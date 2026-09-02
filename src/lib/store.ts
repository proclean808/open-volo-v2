import { create } from "zustand";
import {
  createFleet,
  playbookById,
  routeTask,
  type AgentNode,
  type LabEvent,
  type LabTask,
  type PhoneclawModule,
  type PrivilegeLayer,
  type RoutingDecision,
  type TraceStep,
} from "@/lib/domain";

let taskSeq = 1;
let eventSeq = 1;

function nextTaskId() {
  const id = `t-${taskSeq.toString().padStart(4, "0")}`;
  taskSeq += 1;
  return id;
}

function nextEventId() {
  const id = `e-${eventSeq.toString().padStart(4, "0")}`;
  eventSeq += 1;
  return id;
}

function pushSample(history: number[], value: number, max = 24): number[] {
  const next = history.slice(-max + 1);
  next.push(value);
  return next;
}

function jitter(value: number, spread: number, lo: number, hi: number): number {
  const delta = ((value * 13 + spread * 7) % (spread * 2 + 1)) - spread;
  return Math.max(lo, Math.min(hi, Math.round(value + delta * 0.15)));
}

export interface LabState {
  clock: number;
  nodes: AgentNode[];
  tasks: LabTask[];
  events: LabEvent[];
  selectedNodeId: string;
  lastRoute: RoutingDecision | null;
  pairingNodeId: string | null;
  pairingCode: string | null;
  pairingLeft: number;
  dispatch: (playbookId: string, nodeId: string) => RoutingDecision;
  selectNode: (id: string) => void;
  startShizukuPairing: (nodeId: string) => void;
  unbindShizuku: (nodeId: string) => void;
  grantMagisk: (nodeId: string) => void;
  revokeMagisk: (nodeId: string) => void;
  setZygisk: (nodeId: string, active: boolean) => void;
  setPhoneclaw: (nodeId: string, module: PhoneclawModule, enabled: boolean) => void;
  tick: () => void;
  resetLab: () => void;
}

function bootEvents(): LabEvent[] {
  return [
    {
      id: nextEventId(),
      at: 0,
      nodeId: null,
      layer: "openvolo",
      kind: "info",
      message: "OpenVolo local bridge online. Lab PoC — no physical devices attached.",
    },
    {
      id: nextEventId(),
      at: 0,
      nodeId: null,
      layer: "openvolo",
      kind: "info",
      message: "Policy loaded: prefer Shizuku, reserve Magisk/Zygisk.",
    },
    {
      id: nextEventId(),
      at: 0,
      nodeId: "ov-a7f3",
      layer: "shizuku",
      kind: "ok",
      message: "Pixel 8 Pro Shizuku binder bound (uid 2000, 13.5.4).",
    },
    {
      id: nextEventId(),
      at: 0,
      nodeId: "ov-d44a",
      layer: "zygisk",
      kind: "ok",
      message: "Nothing Phone (2) Zygisk observer ready.",
    },
  ];
}

function initialState() {
  taskSeq = 1;
  eventSeq = 1;
  const nodes = createFleet();
  return {
    clock: 0,
    nodes,
    tasks: [] as LabTask[],
    events: bootEvents(),
    selectedNodeId: "ov-a7f3",
    lastRoute: null as RoutingDecision | null,
    pairingNodeId: null as string | null,
    pairingCode: null as string | null,
    pairingLeft: 0,
  };
}

function emit(
  events: LabEvent[],
  clock: number,
  partial: Omit<LabEvent, "id" | "at">,
): LabEvent[] {
  const next = [
    {
      id: nextEventId(),
      at: clock,
      ...partial,
    },
    ...events,
  ];
  return next.slice(0, 200);
}

export const useLab = create<LabState>((set, get) => ({
  ...initialState(),

  selectNode: (id) => set({ selectedNodeId: id }),

  dispatch: (playbookId, nodeId) => {
    const state = get();
    const playbook = playbookById(playbookId);
    const node = state.nodes.find((n) => n.id === nodeId);
    if (!playbook || !node) {
      const denied: RoutingDecision = {
        playbookId,
        nodeId,
        layer: "openvolo",
        allowed: false,
        reason: "Unknown playbook or node.",
        path: ["openvolo"],
      };
      return denied;
    }

    const decision = routeTask(playbook, node);
    const taskId = nextTaskId();
    const trace: TraceStep[] = [
      {
        at: state.clock,
        layer: "openvolo",
        message: `Accept ${taskId} · ${playbook.name}`,
      },
      {
        at: state.clock,
        layer: "openvolo",
        message: `Classify ${playbook.category} → ${decision.layer}`,
      },
    ];

    if (!decision.allowed) {
      trace.push({
        at: state.clock,
        layer: decision.layer,
        message: `Deny · ${decision.reason}`,
      });
      const task: LabTask = {
        id: taskId,
        playbookId,
        nodeId,
        layer: decision.layer,
        status: "denied",
        createdAt: state.clock,
        completedAt: state.clock,
        denyReason: decision.reason,
        trace,
        result: null,
      };
      set({
        lastRoute: decision,
        selectedNodeId: nodeId,
        tasks: [task, ...state.tasks].slice(0, 80),
        events: emit(state.events, state.clock, {
          nodeId,
          layer: decision.layer,
          kind: "deny",
          message: `${playbook.name} denied on ${node.name} — ${decision.reason}`,
        }),
      });
      return decision;
    }

    const task: LabTask = {
      id: taskId,
      playbookId,
      nodeId,
      layer: decision.layer,
      status: "queued",
      createdAt: state.clock,
      completedAt: null,
      denyReason: null,
      trace,
      result: null,
    };

    set({
      lastRoute: decision,
      selectedNodeId: nodeId,
      tasks: [task, ...state.tasks].slice(0, 80),
      events: emit(state.events, state.clock, {
        nodeId,
        layer: "openvolo",
        kind: "info",
        message: `Queued ${playbook.name} on ${node.name} via ${decision.layer}`,
      }),
      nodes: state.nodes.map((n) =>
        n.id === nodeId && n.status !== "offline" ? { ...n, status: "busy" } : n,
      ),
    });
    return decision;
  },

  startShizukuPairing: (nodeId) => {
    const state = get();
    const node = state.nodes.find((n) => n.id === nodeId);
    if (!node || node.status === "offline") return;
    if (node.privilege.shizuku === "bound") return;
    const code = String(100000 + (hashNode(nodeId) % 900000));
    set({
      pairingNodeId: nodeId,
      pairingCode: code,
      pairingLeft: 4,
      nodes: state.nodes.map((n) =>
        n.id === nodeId
          ? {
              ...n,
              privilege: { ...n.privilege, shizuku: "adb-pending" },
            }
          : n,
      ),
      events: emit(state.events, state.clock, {
        nodeId,
        layer: "shizuku",
        kind: "info",
        message: `ADB pairing started on ${node.name}. Code ${code}.`,
      }),
    });
  },

  unbindShizuku: (nodeId) => {
    const state = get();
    const node = state.nodes.find((n) => n.id === nodeId);
    if (!node) return;
    set({
      pairingNodeId: state.pairingNodeId === nodeId ? null : state.pairingNodeId,
      pairingCode: state.pairingNodeId === nodeId ? null : state.pairingCode,
      nodes: state.nodes.map((n) =>
        n.id === nodeId
          ? {
              ...n,
              privilege: { ...n.privilege, shizuku: "unbound" },
              shizukuUid: null,
              shizukuVersion: null,
              phoneclaw: {
                telephony: false,
                notifications: false,
                accessibility: false,
              },
            }
          : n,
      ),
      events: emit(state.events, state.clock, {
        nodeId,
        layer: "shizuku",
        kind: "warn",
        message: `Shizuku unbound on ${node.name}. PhoneCLAW modules dropped.`,
      }),
    });
  },

  grantMagisk: (nodeId) => {
    const state = get();
    const node = state.nodes.find((n) => n.id === nodeId);
    if (!node || node.privilege.magisk === "absent") return;
    set({
      nodes: state.nodes.map((n) =>
        n.id === nodeId ? { ...n, privilege: { ...n.privilege, magiskSu: true } } : n,
      ),
      events: emit(state.events, state.clock, {
        nodeId,
        layer: "magisk",
        kind: "ok",
        message: `MagiskSU granted to OpenVolo on ${node.name}.`,
      }),
    });
  },

  revokeMagisk: (nodeId) => {
    const state = get();
    const node = state.nodes.find((n) => n.id === nodeId);
    if (!node) return;
    set({
      nodes: state.nodes.map((n) =>
        n.id === nodeId
          ? {
              ...n,
              privilege: {
                ...n.privilege,
                magiskSu: false,
                magisk: n.privilege.magisk === "zygisk-active" ? "present" : n.privilege.magisk,
              },
            }
          : n,
      ),
      events: emit(state.events, state.clock, {
        nodeId,
        layer: "magisk",
        kind: "warn",
        message: `MagiskSU revoked on ${node.name}. Zygisk observers detached.`,
      }),
    });
  },

  setZygisk: (nodeId, active) => {
    const state = get();
    const node = state.nodes.find((n) => n.id === nodeId);
    if (!node || node.privilege.magisk === "absent") return;
    if (active && !node.privilege.magiskSu) return;
    set({
      nodes: state.nodes.map((n) =>
        n.id === nodeId
          ? {
              ...n,
              privilege: {
                ...n.privilege,
                magisk: active ? "zygisk-active" : "present",
              },
            }
          : n,
      ),
      events: emit(state.events, state.clock, {
        nodeId,
        layer: "zygisk",
        kind: active ? "ok" : "warn",
        message: active
          ? `Zygisk activated on ${node.name}. Observer path armed.`
          : `Zygisk deactivated on ${node.name}.`,
      }),
    });
  },

  setPhoneclaw: (nodeId, module, enabled) => {
    const state = get();
    const node = state.nodes.find((n) => n.id === nodeId);
    if (!node) return;
    if (enabled && node.privilege.shizuku !== "bound") return;
    set({
      nodes: state.nodes.map((n) =>
        n.id === nodeId
          ? { ...n, phoneclaw: { ...n.phoneclaw, [module]: enabled } }
          : n,
      ),
      events: emit(state.events, state.clock, {
        nodeId,
        layer: "shizuku",
        kind: enabled ? "ok" : "info",
        message: `PhoneCLAW ${module} ${enabled ? "enabled" : "disabled"} on ${node.name}.`,
      }),
    });
  },

  tick: () => {
    const state = get();
    const clock = state.clock + 1;
    let events = state.events;
    let pairingNodeId = state.pairingNodeId;
    let pairingCode = state.pairingCode;
    let pairingLeft = state.pairingLeft;

    let nodes = state.nodes.map((node) => {
      if (node.status === "offline") return node;
      const cpu = jitter(node.telemetry.cpu, 8, 2, 78);
      const intents = jitter(node.telemetry.intentsPerMin, 6, 0, 64);
      const battery =
        clock % 18 === 0
          ? Math.max(4, node.telemetry.battery - (node.status === "busy" ? 1 : 0))
          : node.telemetry.battery;
      return {
        ...node,
        telemetry: {
          ...node.telemetry,
          cpu,
          intentsPerMin: intents,
          battery,
          mem: Math.max(1.4, Math.min(node.telemetry.memTotal - 0.4, node.telemetry.mem + ((cpu - 20) * 0.01))),
          cpuHistory: pushSample(node.telemetry.cpuHistory, cpu),
          intentHistory: pushSample(node.telemetry.intentHistory, intents),
        },
      };
    });

    if (pairingNodeId && pairingLeft > 0) {
      pairingLeft -= 1;
      if (pairingLeft === 0) {
        const id = pairingNodeId;
        nodes = nodes.map((n) =>
          n.id === id
            ? {
                ...n,
                privilege: { ...n.privilege, shizuku: "bound" },
                shizukuUid: 2000,
                shizukuVersion: "13.6.0",
                status: n.status === "idle" ? "online" : n.status,
              }
            : n,
        );
        const bound = nodes.find((n) => n.id === id);
        events = emit(events, clock, {
          nodeId: id,
          layer: "shizuku",
          kind: "ok",
          message: `Shizuku bound on ${bound?.name ?? id} (uid 2000).`,
        });
        pairingNodeId = null;
        pairingCode = null;
      }
    }

    const tasks = state.tasks.map((task) => {
      if (task.status === "ok" || task.status === "denied" || task.status === "failed") {
        return task;
      }
      const playbook = playbookById(task.playbookId);
      const node = nodes.find((n) => n.id === task.nodeId);
      const age = clock - task.createdAt;

      if (task.status === "queued" && age >= 1) {
        return {
          ...task,
          status: "routing" as const,
          trace: [
            ...task.trace,
            {
              at: clock,
              layer: "openvolo" as PrivilegeLayer,
              message: playbook
                ? `Policy · ${playbook.rationale}`
                : "Policy · unknown playbook",
            },
          ],
        };
      }

      if (task.status === "routing" && age >= 2) {
        return {
          ...task,
          status: "executing" as const,
          trace: [
            ...task.trace,
            {
              at: clock,
              layer: task.layer,
              message: `${layerExecLine(task.layer, playbook?.name ?? "task")}`,
            },
          ],
        };
      }

      if (task.status === "executing" && age >= 4) {
        const result = synthesizeResult(task.layer, playbook?.id ?? "", node);
        events = emit(events, clock, {
          nodeId: task.nodeId,
          layer: task.layer,
          kind: "ok",
          message: `${playbook?.name ?? "Task"} completed on ${node?.name ?? task.nodeId}`,
        });
        return {
          ...task,
          status: "ok" as const,
          completedAt: clock,
          result,
          trace: [
            ...task.trace,
            {
              at: clock,
              layer: "openvolo" as PrivilegeLayer,
              message: `Ack ${clock - task.createdAt}s · ${result}`,
            },
          ],
        };
      }

      return task;
    });

    nodes = nodes.map((n) => {
      const busy = tasks.some(
        (t) => t.nodeId === n.id && (t.status === "queued" || t.status === "routing" || t.status === "executing"),
      );
      if (n.status === "offline") return n;
      if (busy) return { ...n, status: "busy" };
      if (n.privilege.shizuku === "bound") return { ...n, status: "online" };
      return { ...n, status: "idle" };
    });

    set({
      clock,
      nodes,
      tasks,
      events,
      pairingNodeId,
      pairingCode,
      pairingLeft,
    });
  },

  resetLab: () => set(initialState()),
}));

function hashNode(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i += 1) h = (h * 31 + id.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function layerExecLine(layer: PrivilegeLayer, name: string): string {
  switch (layer) {
    case "shizuku":
      return `Shizuku binder transact · ${name}`;
    case "magisk":
      return `MagiskSU exec · ${name}`;
    case "zygisk":
      return `Zygisk observer attach · ${name} (no payload)`;
    default:
      return `OpenVolo bridge · ${name}`;
  }
}

function synthesizeResult(
  layer: PrivilegeLayer,
  playbookId: string,
  node: AgentNode | undefined,
): string {
  if (!node) return "no node";
  switch (playbookId) {
    case "pb-thermal":
      return `thermal=ok cpu=${node.telemetry.cpu}% bat=${node.telemetry.battery}%`;
    case "pb-intent":
      return "ActivityManager result=0";
    case "pb-packages":
      return `packages=${128 + (hashNode(node.id) % 90)} (truncated)`;
    case "pb-notify":
      return "NotificationListener bound · 0 posts buffered";
    case "pb-a11y":
      return "windowTree nodes=42 depth=6";
    case "pb-radio":
      return "SIM=ready signal=-91dBm call=IDLE";
    case "pb-dial":
      return "ACTION_DIAL delivered";
    case "pb-overlay":
      return "overlay mounted /lab/ovl (ro)";
    case "pb-selinux":
      return "avc=3 denials (lab stub)";
    case "pb-daemon":
      return "helper pid=lab-4421 heartbeat=ok";
    case "pb-zygote":
      return "observer registered · forks=0 injected=0";
    case "pb-socket":
      return "connect() counter=0 bytes_copied=0";
    default:
      return `${layer} ack`;
  }
}
