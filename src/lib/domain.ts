export type NodeStatus = "online" | "busy" | "idle" | "offline";
export type ShizukuState = "bound" | "adb-pending" | "unbound";
export type MagiskState = "absent" | "present" | "zygisk-active";
export type PrivilegeLayer = "openvolo" | "shizuku" | "magisk" | "zygisk";
export type PlaybookCategory =
  | "telemetry"
  | "intent"
  | "telephony"
  | "notification"
  | "accessibility"
  | "system"
  | "hook";
export type TaskStatus =
  | "queued"
  | "routing"
  | "executing"
  | "ok"
  | "denied"
  | "failed";
export type PhoneclawModule = "telephony" | "notifications" | "accessibility";

export interface Privilege {
  shizuku: ShizukuState;
  magisk: MagiskState;
  magiskSu: boolean;
}

export interface PhoneclawServices {
  telephony: boolean;
  notifications: boolean;
  accessibility: boolean;
}

export interface Telemetry {
  cpu: number;
  mem: number;
  memTotal: number;
  battery: number;
  intentsPerMin: number;
  cpuHistory: number[];
  intentHistory: number[];
}

export interface AgentNode {
  id: string;
  name: string;
  codename: string;
  model: string;
  android: string;
  api: number;
  abi: string;
  status: NodeStatus;
  privilege: Privilege;
  phoneclaw: PhoneclawServices;
  telemetry: Telemetry;
  shizukuUid: number | null;
  shizukuVersion: string | null;
  profile: "production" | "lab" | "hardened" | "dev";
  notes: string;
}

export interface Playbook {
  id: string;
  name: string;
  summary: string;
  category: PlaybookCategory;
  requiredLayer: Exclude<PrivilegeLayer, "openvolo">;
  rationale: string;
  steps: string[];
  phoneclaw?: PhoneclawModule;
}

export interface TraceStep {
  at: number;
  layer: PrivilegeLayer;
  message: string;
}

export interface LabTask {
  id: string;
  playbookId: string;
  nodeId: string;
  layer: PrivilegeLayer;
  status: TaskStatus;
  createdAt: number;
  completedAt: number | null;
  denyReason: string | null;
  trace: TraceStep[];
  result: string | null;
}

export interface LabEvent {
  id: string;
  at: number;
  nodeId: string | null;
  layer: PrivilegeLayer;
  kind: "info" | "ok" | "warn" | "deny";
  message: string;
}

export interface RoutingDecision {
  playbookId: string;
  nodeId: string;
  layer: PrivilegeLayer;
  allowed: boolean;
  reason: string;
  path: PrivilegeLayer[];
}

export const PLAYBOOKS: Playbook[] = [
  {
    id: "pb-thermal",
    name: "Capture thermal telemetry",
    summary: "Read battery, thermal zones, and binder stats through Shizuku IPC.",
    category: "telemetry",
    requiredLayer: "shizuku",
    rationale:
      "Device telemetry is a privileged system API. Shizuku exposes it over a persistent binder without MagiskSU.",
    steps: [
      "OpenVolo accepts the task and classifies it as production telemetry",
      "Policy pins the execution layer to Shizuku (Magisk is not required)",
      "Shizuku server performs binder transact on IBatteryStats / thermal HAL",
      "Payload returns to the agent node and is stored in the local ring buffer",
    ],
  },
  {
    id: "pb-intent",
    name: "Dispatch VIEW intent",
    summary: "Fire a VIEW intent from the agent worker without an interactive prompt.",
    category: "intent",
    requiredLayer: "shizuku",
    rationale:
      "Intent dispatch is a standard automation path. OpenVolo bridges it through Shizuku privileged IPC.",
    steps: [
      "OpenVolo serializes the intent envelope",
      "Shizuku executes ActivityManager dispatch as the privileged server UID",
      "Target activity resolves; result code returns to PhoneCLAW",
    ],
  },
  {
    id: "pb-packages",
    name: "Enumerate installed packages",
    summary: "List package names via PackageManager through the Shizuku binder.",
    category: "telemetry",
    requiredLayer: "shizuku",
    rationale:
      "Package visibility on modern Android is gated. Shizuku is sufficient; process injection is not.",
    steps: [
      "Policy rejects Zygisk — enumeration is not a hook task",
      "Shizuku calls IPackageManager.getInstalledPackages",
      "OpenVolo returns a truncated inventory to the console",
    ],
  },
  {
    id: "pb-notify",
    name: "Bind notification observer",
    summary: "Attach PhoneCLAW’s notification listener through Shizuku.",
    category: "notification",
    requiredLayer: "shizuku",
    phoneclaw: "notifications",
    rationale:
      "Notification listeners normally require a user prompt. PhoneCLAW uses Shizuku to bind the service for lab devices.",
    steps: [
      "OpenVolo checks PhoneCLAW notifications module is enabled",
      "Shizuku binds NotificationListenerService without a settings prompt",
      "Observer is armed; subsequent posts are mirrored into the lab journal",
    ],
  },
  {
    id: "pb-a11y",
    name: "Dump accessibility window tree",
    summary: "Snapshot the current accessibility node tree for automation.",
    category: "accessibility",
    requiredLayer: "shizuku",
    phoneclaw: "accessibility",
    rationale:
      "Accessibility dumps are privileged but do not need kernel access. Shizuku is the production path.",
    steps: [
      "OpenVolo verifies PhoneCLAW accessibility module",
      "Shizuku queries AccessibilityManager windows",
      "Tree is serialized and returned for inspection",
    ],
  },
  {
    id: "pb-radio",
    name: "Query radio and SIM state",
    summary: "Read signal, SIM, and call-state enums via telephony APIs.",
    category: "telephony",
    requiredLayer: "shizuku",
    phoneclaw: "telephony",
    rationale:
      "Telephony state is a privileged API. PhoneCLAW exposes it through Shizuku; Magisk is reserved for deeper hooks.",
    steps: [
      "OpenVolo verifies PhoneCLAW telephony module",
      "Shizuku reads TelephonyManager state (signal, SIM, call enum)",
      "No message bodies or audio are captured — state only",
    ],
  },
  {
    id: "pb-dial",
    name: "Dispatch DIAL intent",
    summary: "Open the dialer with a prefilled number. Does not place a silent call.",
    category: "telephony",
    requiredLayer: "shizuku",
    phoneclaw: "telephony",
    rationale:
      "DIAL is an explicit user-visible intent. Shizuku can dispatch it; silent CALL is out of policy.",
    steps: [
      "Policy allows DIAL, denies ACTION_CALL without user confirmation",
      "Shizuku dispatches ACTION_DIAL",
      "Dialer activity is brought to the foreground",
    ],
  },
  {
    id: "pb-overlay",
    name: "Mount read-only overlay (lab)",
    summary: "Mount a Magisk overlay on a read-only partition. Lab devices only.",
    category: "system",
    requiredLayer: "magisk",
    rationale:
      "Overlay mounts mutate the filesystem namespace. Shizuku cannot do this — MagiskSU is required.",
    steps: [
      "Policy upgrades the layer from Shizuku to MagiskSU",
      "OpenVolo confirms Magisk is present and MagiskSU is granted",
      "MagiskSU mounts the overlay; result is journaled",
    ],
  },
  {
    id: "pb-selinux",
    name: "Read SELinux denials",
    summary: "Pull recent avc denials from the kernel log via MagiskSU.",
    category: "system",
    requiredLayer: "magisk",
    rationale:
      "dmesg/klog is a root-only surface. Reserved for Magisk; never routed through Shizuku.",
    steps: [
      "Policy requires MagiskSU",
      "MagiskSU reads kernel log (lab stub, last 12 lines)",
      "Denials are parsed and returned",
    ],
  },
  {
    id: "pb-daemon",
    name: "Start MagiskSU helper daemon",
    summary: "Spawn a persistent helper under MagiskSU for long-lived lab work.",
    category: "system",
    requiredLayer: "magisk",
    rationale:
      "Persistent daemons that outlive the agent process sit below Shizuku’s lifetime. Magisk only.",
    steps: [
      "OpenVolo requests MagiskSU",
      "Helper daemon is forked and registered",
      "Heartbeat appears in the journal",
    ],
  },
  {
    id: "pb-zygote",
    name: "Register process-start observer",
    summary: "Lab stub: observe zygote forks. Does not inject bytecode into apps.",
    category: "hook",
    requiredLayer: "zygisk",
    rationale:
      "Zygote-time observation needs Zygisk. OpenVolo never injects payloads from this console — observer only.",
    steps: [
      "Policy requires Zygisk (Shizuku and MagiskSU are insufficient)",
      "Zygisk module registers a process-start observer",
      "Fork events are counted; no bytecode is loaded into the target",
    ],
  },
  {
    id: "pb-socket",
    name: "Attach socket monitor (lab stub)",
    summary: "Count outbound connect() from a target process. No payload capture.",
    category: "hook",
    requiredLayer: "zygisk",
    rationale:
      "Socket monitoring at process start is a Zygisk hook. Payload interception is disabled in this PoC.",
    steps: [
      "Zygisk confirms the target process is in the allow-list",
      "connect() counter is attached",
      "Counts stream back through OpenVolo — no bytes copied",
    ],
  },
];

export const POLICY_RULES = [
  {
    id: "prefer-shizuku",
    title: "Prefer Shizuku in production",
    body: "Telemetry, intent dispatch, notification listeners, and accessibility automation ride Shizuku privileged IPC. This keeps the security footprint small and avoids continuous MagiskSU.",
  },
  {
    id: "reserve-magisk",
    title: "Reserve MagiskSU for overlays and root",
    body: "Magisk is required only when the task mutates a read-only namespace, needs kernel logs, or must run a persistent daemon below the Shizuku server.",
  },
  {
    id: "reserve-zygisk",
    title: "Reserve Zygisk for process-start hooks",
    body: "Zygisk is an execution boundary, not a default. This PoC registers observers only — it does not inject bytecode into third-party apps.",
  },
  {
    id: "openvolo-bridge",
    title: "OpenVolo is always the local bridge",
    body: "Agent workers never talk to Shizuku or Magisk directly. OpenVolo classifies, routes, and journals every task.",
  },
  {
    id: "phoneclaw-modules",
    title: "PhoneCLAW modules sit on OpenVolo",
    body: "Telephony, notifications, and accessibility are PhoneCLAW services. They still execute through Shizuku unless a playbook explicitly demands Magisk or Zygisk.",
  },
] as const;

function sampleSeries(seed: string, base: number, spread: number, length = 24): number[] {
  const h = Math.abs(
    seed.split("").reduce((acc, ch) => (acc * 33 + ch.charCodeAt(0)) | 0, 7),
  );
  return Array.from({ length }, (_, i) => {
    const wave = Math.sin((i + (h % 11)) / 3.4) * (spread * 0.45);
    const step = ((h + i * 13) % spread) - spread / 2;
    return Math.max(2, Math.min(96, Math.round(base + wave + step * 0.25)));
  });
}

export function createFleet(): AgentNode[] {
  const nodes: AgentNode[] = [
    {
      id: "ov-a7f3",
      name: "Pixel 8 Pro",
      codename: "husky",
      model: "Pixel 8 Pro",
      android: "15",
      api: 35,
      abi: "arm64-v8a",
      status: "online",
      privilege: { shizuku: "bound", magisk: "absent", magiskSu: false },
      phoneclaw: { telephony: true, notifications: true, accessibility: true },
      telemetry: {
        cpu: 11,
        mem: 4.2,
        memTotal: 12,
        battery: 81,
        intentsPerMin: 14,
        cpuHistory: sampleSeries("ov-a7f3-cpu", 12, 16),
        intentHistory: sampleSeries("ov-a7f3-int", 14, 10),
      },
      shizukuUid: 2000,
      shizukuVersion: "13.5.4",
      profile: "production",
      notes: "Primary production profile. Shizuku-only; Magisk is not installed.",
    },
    {
      id: "ov-b21c",
      name: "Pixel 7a",
      codename: "lynx",
      model: "Pixel 7a",
      android: "14",
      api: 34,
      abi: "arm64-v8a",
      status: "idle",
      privilege: { shizuku: "bound", magisk: "present", magiskSu: true },
      phoneclaw: { telephony: true, notifications: true, accessibility: false },
      telemetry: {
        cpu: 6,
        mem: 3.1,
        memTotal: 8,
        battery: 64,
        intentsPerMin: 4,
        cpuHistory: sampleSeries("ov-b21c-cpu", 7, 12),
        intentHistory: sampleSeries("ov-b21c-int", 5, 8),
      },
      shizukuUid: 2000,
      shizukuVersion: "13.5.4",
      profile: "lab",
      notes: "Lab device with MagiskSU granted. Zygisk is off — Magisk tasks allowed, hooks denied.",
    },
    {
      id: "ov-c90e",
      name: "Galaxy S24",
      codename: "e1q",
      model: "SM-S921U",
      android: "14",
      api: 34,
      abi: "arm64-v8a",
      status: "idle",
      privilege: { shizuku: "adb-pending", magisk: "absent", magiskSu: false },
      phoneclaw: { telephony: false, notifications: false, accessibility: false },
      telemetry: {
        cpu: 3,
        mem: 5.4,
        memTotal: 12,
        battery: 92,
        intentsPerMin: 0,
        cpuHistory: sampleSeries("ov-c90e-cpu", 4, 8),
        intentHistory: sampleSeries("ov-c90e-int", 1, 4),
      },
      shizukuUid: null,
      shizukuVersion: null,
      profile: "production",
      notes: "Shizuku server has not been started. Bind via ADB before dispatching.",
    },
    {
      id: "ov-d44a",
      name: "Nothing Phone (2)",
      codename: "Pong",
      model: "A065",
      android: "15",
      api: 35,
      abi: "arm64-v8a",
      status: "online",
      privilege: { shizuku: "bound", magisk: "zygisk-active", magiskSu: true },
      phoneclaw: { telephony: true, notifications: true, accessibility: true },
      telemetry: {
        cpu: 18,
        mem: 6.8,
        memTotal: 12,
        battery: 47,
        intentsPerMin: 22,
        cpuHistory: sampleSeries("ov-d44a-cpu", 18, 20),
        intentHistory: sampleSeries("ov-d44a-int", 20, 14),
      },
      shizukuUid: 2000,
      shizukuVersion: "13.6.0",
      profile: "lab",
      notes: "Full lab stack: Shizuku + MagiskSU + Zygisk. Use for hook playbooks.",
    },
    {
      id: "ov-e18f",
      name: "OnePlus 12",
      codename: "waffle",
      model: "CPH2583",
      android: "15",
      api: 35,
      abi: "arm64-v8a",
      status: "idle",
      privilege: { shizuku: "unbound", magisk: "present", magiskSu: false },
      phoneclaw: { telephony: false, notifications: false, accessibility: false },
      telemetry: {
        cpu: 5,
        mem: 7.1,
        memTotal: 16,
        battery: 55,
        intentsPerMin: 0,
        cpuHistory: sampleSeries("ov-e18f-cpu", 5, 10),
        intentHistory: sampleSeries("ov-e18f-int", 1, 3),
      },
      shizukuUid: null,
      shizukuVersion: null,
      profile: "lab",
      notes: "Magisk is installed but MagiskSU is not granted. Shizuku is unbound.",
    },
    {
      id: "ov-f03b",
      name: "Pixel 6 (GrapheneOS)",
      codename: "oriole",
      model: "Pixel 6",
      android: "15",
      api: 35,
      abi: "arm64-v8a",
      status: "online",
      privilege: { shizuku: "bound", magisk: "absent", magiskSu: false },
      phoneclaw: { telephony: false, notifications: true, accessibility: true },
      telemetry: {
        cpu: 9,
        mem: 3.8,
        memTotal: 8,
        battery: 73,
        intentsPerMin: 7,
        cpuHistory: sampleSeries("ov-f03b-cpu", 9, 12),
        intentHistory: sampleSeries("ov-f03b-int", 7, 8),
      },
      shizukuUid: 2000,
      shizukuVersion: "13.5.4",
      profile: "hardened",
      notes: "Hardened production node. Telephony module disabled by policy. Magisk blocked.",
    },
    {
      id: "ov-g77d",
      name: "Emulator API 35",
      codename: "sdk_gphone64",
      model: "Android Emulator",
      android: "15",
      api: 35,
      abi: "x86_64",
      status: "busy",
      privilege: { shizuku: "bound", magisk: "zygisk-active", magiskSu: true },
      phoneclaw: { telephony: true, notifications: true, accessibility: true },
      telemetry: {
        cpu: 34,
        mem: 5.5,
        memTotal: 8,
        battery: 100,
        intentsPerMin: 41,
        cpuHistory: sampleSeries("ov-g77d-cpu", 32, 22),
        intentHistory: sampleSeries("ov-g77d-int", 38, 18),
      },
      shizukuUid: 2000,
      shizukuVersion: "13.6.0",
      profile: "dev",
      notes: "CI emulator with the full stack. Safe to fire hook playbooks.",
    },
    {
      id: "ov-h55a",
      name: "Z Fold 5",
      codename: "q5q",
      model: "SM-F946U",
      android: "14",
      api: 34,
      abi: "arm64-v8a",
      status: "offline",
      privilege: { shizuku: "unbound", magisk: "absent", magiskSu: false },
      phoneclaw: { telephony: false, notifications: false, accessibility: false },
      telemetry: {
        cpu: 0,
        mem: 0,
        memTotal: 12,
        battery: 12,
        intentsPerMin: 0,
        cpuHistory: sampleSeries("ov-h55a-cpu", 2, 4),
        intentHistory: sampleSeries("ov-h55a-int", 0, 2),
      },
      shizukuUid: null,
      shizukuVersion: null,
      profile: "production",
      notes: "Unreachable. Last seen 6h ago.",
    },
  ];
  return nodes;
}

export function playbookById(id: string): Playbook | undefined {
  return PLAYBOOKS.find((p) => p.id === id);
}

export function routeTask(playbook: Playbook, node: AgentNode): RoutingDecision {
  const path: PrivilegeLayer[] = ["openvolo"];
  const required = playbook.requiredLayer;
  path.push(required === "zygisk" ? "zygisk" : required);

  if (node.status === "offline") {
    return {
      playbookId: playbook.id,
      nodeId: node.id,
      layer: "openvolo",
      allowed: false,
      reason: "Node is offline. OpenVolo cannot bridge to a disconnected agent.",
      path: ["openvolo"],
    };
  }

  if (playbook.phoneclaw && !node.phoneclaw[playbook.phoneclaw]) {
    return {
      playbookId: playbook.id,
      nodeId: node.id,
      layer: "openvolo",
      allowed: false,
      reason: `PhoneCLAW ${playbook.phoneclaw} module is disabled on this node.`,
      path: ["openvolo"],
    };
  }

  if (required === "shizuku") {
    if (node.privilege.shizuku !== "bound") {
      return {
        playbookId: playbook.id,
        nodeId: node.id,
        layer: "shizuku",
        allowed: false,
        reason:
          node.privilege.shizuku === "adb-pending"
            ? "Shizuku server is ADB-pending. Start the server, then retry."
            : "Shizuku is unbound. Bind via ADB or Magisk before dispatching production tasks.",
        path: ["openvolo", "shizuku"],
      };
    }
    return {
      playbookId: playbook.id,
      nodeId: node.id,
      layer: "shizuku",
      allowed: true,
      reason:
        "Routed to Shizuku. Magisk is not required for this playbook and will not be invoked.",
      path: ["openvolo", "shizuku"],
    };
  }

  if (required === "magisk") {
    if (node.privilege.magisk === "absent") {
      return {
        playbookId: playbook.id,
        nodeId: node.id,
        layer: "magisk",
        allowed: false,
        reason:
          "Magisk is absent. Overlay, klog, and daemon playbooks are reserved for MagiskSU lab devices.",
        path: ["openvolo", "magisk"],
      };
    }
    if (!node.privilege.magiskSu) {
      return {
        playbookId: playbook.id,
        nodeId: node.id,
        layer: "magisk",
        allowed: false,
        reason: "Magisk is present but MagiskSU is not granted to OpenVolo.",
        path: ["openvolo", "magisk"],
      };
    }
    return {
      playbookId: playbook.id,
      nodeId: node.id,
      layer: "magisk",
      allowed: true,
      reason:
        "Shizuku is insufficient for this boundary. Routed to MagiskSU as a reserved lab path.",
      path: ["openvolo", "magisk"],
    };
  }

  // zygisk
  if (node.privilege.magisk !== "zygisk-active") {
    return {
      playbookId: playbook.id,
      nodeId: node.id,
      layer: "zygisk",
      allowed: false,
      reason:
        node.privilege.magisk === "absent"
          ? "Zygisk requires Magisk. This node has no Magisk installation."
          : "Zygisk is not active. Enable Zygisk on this lab device, then retry.",
      path: ["openvolo", "zygisk"],
    };
  }
  return {
    playbookId: playbook.id,
    nodeId: node.id,
    layer: "zygisk",
    allowed: true,
    reason:
      "Routed to Zygisk. Observer-only lab stub — no bytecode is injected into the target process.",
    path: ["openvolo", "zygisk"],
  };
}

export function layerLabel(layer: PrivilegeLayer): string {
  switch (layer) {
    case "openvolo":
      return "OpenVolo";
    case "shizuku":
      return "Shizuku";
    case "magisk":
      return "MagiskSU";
    case "zygisk":
      return "Zygisk";
  }
}
