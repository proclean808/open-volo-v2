import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { a as PLAYBOOKS, c as formatClock, i as Button, r as useLab } from "./router-CN8DFfae.mjs";
import { a as Label, c as SelectItem, i as CardTitle, l as SelectTrigger, n as CardContent, o as Select, r as CardHeader, s as SelectContent, t as Card, u as SelectValue } from "./select-fUGXiyA3.mjs";
import { t as Switch } from "./switch-DTnSOEtj.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/phoneclaw-C2hZGVSB.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var MODULES = [
	{
		key: "telephony",
		title: "Telephony",
		summary: "Radio, SIM, and call-state enums. No message bodies, no audio.",
		playbookId: "pb-radio",
		probes: (node, clock) => [
			`${formatClock(clock)}  TelephonyManager.getSimState() = READY`,
			`${formatClock(clock)}  getNetworkType() = LTE  rssi=-${80 + clock % 17}dBm`,
			`${formatClock(clock)}  getCallState() = IDLE`,
			`${formatClock(clock)}  OpenVolo policy: ACTION_CALL blocked, ACTION_DIAL allowed`,
			`${formatClock(clock)}  node=${node.id} shizuku=${node.shizukuVersion ?? "unbound"}`
		]
	},
	{
		key: "notifications",
		title: "Notifications",
		summary: "Listener bind plus a lab stream of posted notifications.",
		playbookId: "pb-notify",
		probes: (node, clock) => [
			`${formatClock(clock)}  NotificationListenerService.bind() ok`,
			`${formatClock(clock)}  channels enumerated: sys, msg, media (3)`,
			`${formatClock(clock)}  posted com.android.systemui · Battery  (lab)`,
			`${formatClock(clock)}  posted ${node.codename}.agent · heartbeat`,
			`${formatClock(clock)}  buffer=2  leak=0`
		]
	},
	{
		key: "accessibility",
		title: "Accessibility",
		summary: "Window tree dump for automation. No keylogging.",
		playbookId: "pb-a11y",
		probes: (node, clock) => [
			`${formatClock(clock)}  AccessibilityManager.windows = 2`,
			`${formatClock(clock)}  ├ launcher  pkg=com.google.android.apps.nexuslauncher`,
			`${formatClock(clock)}  └ ${node.name} status bar`,
			`${formatClock(clock)}  nodes=42 depth=6  clickable=11`,
			`${formatClock(clock)}  dump complete`
		]
	}
];
function PhoneclawLab() {
	const nodes = useLab((s) => s.nodes);
	const selectedNodeId = useLab((s) => s.selectedNodeId);
	const selectNode = useLab((s) => s.selectNode);
	const setPhoneclaw = useLab((s) => s.setPhoneclaw);
	const dispatch = useLab((s) => s.dispatch);
	const clock = useLab((s) => s.clock);
	const [output, setOutput] = (0, import_react.useState)([]);
	const node = nodes.find((n) => n.id === selectedNodeId) ?? nodes[0];
	const shizukuBound = node?.privilege.shizuku === "bound";
	const related = (0, import_react.useMemo)(() => PLAYBOOKS.filter((p) => p.phoneclaw), []);
	if (!node) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase",
						children: "PhoneCLAW"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 text-3xl font-medium tracking-tight",
						children: "Module lab"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted-foreground",
						children: "Programmatic control over telephony state, notification listeners, and accessibility — all through OpenVolo and Shizuku. Magisk is not required for these modules."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex max-w-md flex-col gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "pc-node",
					children: "Target node"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
					value: node.id,
					onValueChange: selectNode,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
						id: "pc-node",
						"aria-label": "Target node",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: nodes.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
						value: n.id,
						children: n.name
					}, n.id)) })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 lg:grid-cols-3",
				children: MODULES.map((mod) => {
					const enabled = node.phoneclaw[mod.key];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
						className: "flex flex-row items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: mod.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: mod.summary
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
							checked: enabled,
							disabled: !shizukuBound,
							onCheckedChange: (v) => setPhoneclaw(node.id, mod.key, v),
							"aria-label": `Toggle ${mod.title}`
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
						className: "flex flex-col gap-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "sm",
							disabled: !enabled || !shizukuBound,
							onClick: () => {
								dispatch(mod.playbookId, node.id);
								setOutput(mod.probes(node, clock));
							},
							children: "Probe module"
						})
					})] }, mod.key);
				})
			}),
			!shizukuBound ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-warn",
				children: "Shizuku is not bound on this node. Bind it from the node inspector before probing PhoneCLAW."
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Probe output" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: output.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "Run a module probe to see the lab stub output."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
				className: "overflow-x-auto rounded-lg bg-background p-3 font-mono text-[11px] leading-relaxed text-ok",
				children: output.join("\n")
			}) })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Related playbooks" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
				className: "flex flex-col gap-2",
				children: related.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-2 rounded-lg bg-secondary p-3 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-medium",
						children: p.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: p.summary
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						variant: "outline",
						onClick: () => dispatch(p.id, node.id),
						children: "Dispatch"
					})]
				}, p.id))
			})] })
		]
	});
}
function PhoneclawPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneclawLab, {});
}
//#endregion
export { PhoneclawPage as component };
