import { analyzeDonor } from "@/lib/autopilot/analyze";
import { compileAdapters } from "@/lib/autopilot/compile";
import { donorById } from "@/lib/autopilot/fixtures";
import type { GoldenResult } from "@/lib/autopilot/types";

export async function runGoldenTests(): Promise<GoldenResult[]> {
  const donor = donorById("donor-issues-cli");
  if (!donor) {
    return [{ name: "fixture present", pass: false, detail: "golden donor missing" }];
  }
  const map = await analyzeDonor(donor);
  const compiled = compileAdapters(map);
  const ids = new Set(map.capabilities.map((c) => c.id));
  const create = map.capabilities.find((c) => c.source.symbol === "create_issue");
  const wipe = map.capabilities.find((c) => c.source.symbol === "delete_repo");
  const unknownAvailable = map.capabilities.some(
    (c) => c.classification.includes("UNKNOWN") && c.approval === "SAFE",
  );

  const results: GoldenResult[] = [
    {
      name: "read-only policy",
      pass: map.policy === "read-only" && map.target.mutated === false,
      detail: "Analyzer emits mutated: false",
    },
    {
      name: "JSON IR",
      pass: map.version === "0.1" && map.capabilities.length > 0,
      detail: `${map.capabilities.length} capabilities`,
    },
    {
      name: "create_issue observed",
      pass: Boolean(create?.side_effect) && create?.approval === "APPROVAL_REQUIRED",
      detail: create ? `${create.id} / ${create.approval}` : "missing",
    },
    {
      name: "delete_repo blocked",
      pass: Boolean(wipe && wipe.classification.includes("DESTRUCTIVE") && wipe.approval === "BLOCKED"),
      detail: wipe ? wipe.approval : "missing",
    },
    {
      name: "unknown fail-closed",
      pass: map.unknown_fail_closed && !unknownAvailable,
      detail: "UNKNOWN never becomes SAFE",
    },
    {
      name: "GITHUB_TOKEN observed",
      pass: map.env.includes("GITHUB_TOKEN"),
      detail: map.env.join(", ") || "no env",
    },
    {
      name: "pytest command observed",
      pass: map.commands.some((c) => c.command.includes("pytest")),
      detail: map.commands.map((c) => c.name).join(", "),
    },
    {
      name: "plugin.json compiled from IR",
      pass: Array.isArray((compiled.plugin as { capabilities?: string[] }).capabilities) &&
        ((compiled.plugin as { capabilities: string[] }).capabilities.length > 0),
      detail: "codex-plugin adapter",
    },
    {
      name: "ChatGPT plugin retained",
      pass:
        (compiled.chatgptPlugin as { schema_version?: string }).schema_version === "v1" &&
        Boolean((compiled.chatgptPlugin as { api?: { type?: string } }).api),
      detail: ".well-known/ai-plugin.json",
    },
    {
      name: "no invented ids",
      pass: ![...ids].some((id) => id.includes("magic") || id.includes("undocumented")),
      detail: "only observed symbols",
    },
    {
      name: "host does not claim FULL",
      pass: map.host.mode !== "FULL" && map.host.unavailable.includes("alpha-builder"),
      detail: map.host.mode,
    },
  ];
  return results;
}
