export type FileTree = Record<string, string>;

export type ActionClass =
  | "READ"
  | "WRITE"
  | "EXECUTE"
  | "NETWORK"
  | "AUTH"
  | "FINANCIAL"
  | "DEVICE"
  | "DESTRUCTIVE"
  | "PRIVILEGED"
  | "UNKNOWN";

export type Approval = "SAFE" | "APPROVAL_REQUIRED" | "BLOCKED" | "UNKNOWN";

export type Risk = "read" | "write" | "execute" | "network" | "destructive" | "unknown";

export type HostMode = "FULL" | "BOUNDED" | "ADVISORY" | "UNSUPPORTED";

export type StageId =
  | "analyzer"
  | "ir"
  | "classify"
  | "compile"
  | "builder"
  | "verifier"
  | "lattice"
  | "package";

export type StageState = "pass" | "locked" | "reject" | "pending";

export interface SourceRef {
  file: string;
  symbol: string | null;
  line: number | null;
}

export interface Capability {
  id: string;
  name: string;
  source: SourceRef;
  inputs: Record<string, string>;
  outputs: Record<string, string>;
  side_effect: boolean;
  risk: Risk;
  classification: ActionClass[];
  approval: Approval;
  reversible: boolean;
  evidence_required: string[];
  observed: true;
  notes: string;
}

export interface DiscoveredCommand {
  name: string;
  command: string;
  source: string;
  kind: "script" | "cli" | "docker" | "make" | "test";
}

export interface LanguageCount {
  language: string;
  files: number;
  bytes: number;
}

export interface HostNegotiation {
  mode: HostMode;
  observed: string[];
  unavailable: string[];
  reason: string;
}

export interface CapabilityMap {
  version: "0.1";
  generated_by: "platformula-autopilot";
  policy: "read-only";
  target: {
    id: string;
    name: string;
    files: number;
    bytes: number;
    mutated: false;
  };
  languages: LanguageCount[];
  capabilities: Capability[];
  commands: DiscoveredCommand[];
  env: string[];
  routes: { method: string; path: string; file: string }[];
  dependencies: { ecosystem: string; name: string }[];
  host: HostNegotiation;
  tree_sha256: string;
  unknown_fail_closed: true;
}

export interface CompiledAdapters {
  plugin: Record<string, unknown>;
  chatgptPlugin: Record<string, unknown>;
  mcp: Record<string, unknown>;
  openapi: Record<string, unknown>;
  agentsMd: string;
  skills: { name: string; markdown: string }[];
  manifest: Record<string, unknown>;
  policyMap: Record<string, unknown>;
}

export interface EvidenceReceipt {
  run_id: string;
  result: "PASS" | "REJECT";
  baseline_sha256: string;
  capability_count: number;
  validator_exit_code: number;
  evidence_complete: boolean;
  target_mutations: 0;
  verdict: string;
}

export interface GoldenResult {
  name: string;
  pass: boolean;
  detail: string;
}

export interface DonorRepo {
  id: string;
  name: string;
  kind: "product" | "golden" | "api";
  summary: string;
  files: FileTree;
}
