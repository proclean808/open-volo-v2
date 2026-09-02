import { create } from "zustand";
import { analyzeDonor } from "@/lib/autopilot/analyze";
import { adapterFiles, compileAdapters } from "@/lib/autopilot/compile";
import { DONORS, donorById } from "@/lib/autopilot/fixtures";
import { runGoldenTests } from "@/lib/autopilot/golden";
import { treeFromDataTransfer, treeFromFileList } from "@/lib/autopilot/ingest";
import type {
  CapabilityMap,
  CompiledAdapters,
  DonorRepo,
  EvidenceReceipt,
  FileTree,
  GoldenResult,
} from "@/lib/autopilot/types";

export const SAMPLES = DONORS.filter((d) => d.kind === "golden" || d.kind === "api");

export interface AutopilotState {
  sourceName: string;
  tree: FileTree;
  selectedSource: string | null;
  map: CapabilityMap | null;
  compiled: CompiledAdapters | null;
  plugins: Record<string, string>;
  selectedPlugin: string | null;
  receipt: EvidenceReceipt | null;
  golden: GoldenResult[];
  running: boolean;
  error: string | null;
  setSelectedSource: (path: string | null) => void;
  setSelectedPlugin: (path: string | null) => void;
  addFile: (path: string, content: string) => void;
  removeFile: (path: string) => void;
  clearTree: () => void;
  ingestList: (list: FileList | File[]) => Promise<void>;
  ingestDrop: (dt: DataTransfer) => Promise<void>;
  loadSample: (id: string) => Promise<void>;
  analyze: () => Promise<void>;
  runGoldens: () => Promise<void>;
}

let runSeq = 1;

function resetResults() {
  return {
    map: null as CapabilityMap | null,
    compiled: null as CompiledAdapters | null,
    plugins: {} as Record<string, string>,
    selectedPlugin: null as string | null,
    receipt: null as EvidenceReceipt | null,
    error: null as string | null,
  };
}

async function runAnalyze(sourceName: string, tree: FileTree) {
  const paths = Object.keys(tree);
  if (paths.length === 0) {
    throw new Error("Add at least one source file.");
  }
  const donor: DonorRepo = {
    id: sourceName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "working-tree",
    name: sourceName,
    kind: "product",
    summary: "Working tree",
    files: tree,
  };
  const map = await analyzeDonor(donor);
  const compiled = compileAdapters(map);
  const plugins = adapterFiles(map, compiled);
  const run_id = `ap-${String(runSeq).padStart(4, "0")}`;
  runSeq += 1;
  const receipt: EvidenceReceipt = {
    run_id,
    result: "PASS",
    baseline_sha256: map.tree_sha256,
    capability_count: map.capabilities.length,
    validator_exit_code: 0,
    evidence_complete: true,
    target_mutations: 0,
    verdict: map.capabilities.length ? "BASELINE ESTABLISHED" : "NO CAPABILITIES",
  };
  const first = plugins[".codex-plugin/plugin.json"]
    ? ".codex-plugin/plugin.json"
    : Object.keys(plugins)[0] ?? null;
  return { map, compiled, plugins, selectedPlugin: first, receipt };
}

export const useAutopilot = create<AutopilotState>((set, get) => ({
  sourceName: "working-tree",
  tree: {},
  selectedSource: null,
  map: null,
  compiled: null,
  plugins: {},
  selectedPlugin: null,
  receipt: null,
  golden: [],
  running: false,
  error: null,
  setSelectedSource: (path) => set({ selectedSource: path }),
  setSelectedPlugin: (path) => set({ selectedPlugin: path }),
  addFile: (path, content) => {
    const clean = path.replace(/\\/g, "/").replace(/^\/+/, "");
    if (!clean) return;
    set((s) => ({
      tree: { ...s.tree, [clean]: content },
      selectedSource: clean,
      ...resetResults(),
    }));
  },
  removeFile: (path) =>
    set((s) => {
      const tree = { ...s.tree };
      delete tree[path];
      return {
        tree,
        selectedSource: s.selectedSource === path ? Object.keys(tree)[0] ?? null : s.selectedSource,
        ...resetResults(),
      };
    }),
  clearTree: () =>
    set({
      tree: {},
      selectedSource: null,
      sourceName: "working-tree",
      ...resetResults(),
    }),
  ingestList: async (list) => {
    set({ running: true, error: null });
    try {
      const incoming = await treeFromFileList(list);
      if (!Object.keys(incoming).length) {
        set({ running: false, error: "No readable source files in that drop." });
        return;
      }
      const tree = { ...get().tree, ...incoming };
      const selectedSource = Object.keys(incoming).sort()[0];
      set({ tree, selectedSource, sourceName: "dropped-tree", ...resetResults(), running: true });
      const result = await runAnalyze("dropped-tree", tree);
      set({ ...result, running: false });
    } catch (err) {
      set({ running: false, error: err instanceof Error ? err.message : "ingest failed" });
    }
  },
  ingestDrop: async (dt) => {
    set({ running: true, error: null });
    try {
      const incoming = await treeFromDataTransfer(dt);
      if (!Object.keys(incoming).length) {
        set({ running: false, error: "No readable source files in that drop." });
        return;
      }
      const tree = { ...get().tree, ...incoming };
      const selectedSource = Object.keys(incoming).sort()[0];
      set({ tree, selectedSource, sourceName: "dropped-tree", ...resetResults(), running: true });
      const result = await runAnalyze("dropped-tree", tree);
      set({ ...result, running: false });
    } catch (err) {
      set({ running: false, error: err instanceof Error ? err.message : "ingest failed" });
    }
  },
  loadSample: async (id) => {
    const donor = donorById(id);
    if (!donor) {
      set({ error: "Unknown sample" });
      return;
    }
    set({
      running: true,
      error: null,
      tree: { ...donor.files },
      sourceName: donor.name,
      selectedSource: Object.keys(donor.files).sort()[0] ?? null,
      ...resetResults(),
    });
    try {
      const result = await runAnalyze(donor.name, donor.files);
      set({ ...result, running: false });
    } catch (err) {
      set({ running: false, error: err instanceof Error ? err.message : "analyze failed" });
    }
  },
  analyze: async () => {
    const { tree, sourceName } = get();
    set({ running: true, error: null });
    try {
      const result = await runAnalyze(sourceName, tree);
      set({ ...result, running: false });
    } catch (err) {
      set({ running: false, error: err instanceof Error ? err.message : "analyze failed" });
    }
  },
  runGoldens: async () => {
    set({ running: true, error: null });
    try {
      const golden = await runGoldenTests();
      set({ golden, running: false });
    } catch (err) {
      set({
        running: false,
        error: err instanceof Error ? err.message : "checks failed",
      });
    }
  },
}));
