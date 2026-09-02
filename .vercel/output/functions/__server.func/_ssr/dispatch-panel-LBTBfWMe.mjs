import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { a as PLAYBOOKS, d as routeTask, i as Button, l as layerLabel, r as useLab, s as cn, u as playbookById } from "./router-CN8DFfae.mjs";
import { a as Label, c as SelectItem, l as SelectTrigger, o as Select, s as SelectContent, u as SelectValue } from "./select-fUGXiyA3.mjs";
import { n as LayerChip } from "./primitives-6gdyDI7-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/dispatch-panel-LBTBfWMe.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var LAYERS = [
	{
		id: "openvolo",
		caption: "Local bridge"
	},
	{
		id: "shizuku",
		caption: "Privileged IPC"
	},
	{
		id: "magisk",
		caption: "Root boundary"
	},
	{
		id: "zygisk",
		caption: "Process observer"
	}
];
function LayerPath({ decision }) {
	const active = new Set(decision?.path ?? ["openvolo"]);
	const denied = decision && !decision.allowed;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-2 sm:grid-cols-4",
		children: LAYERS.map((layer, index) => {
			const on = active.has(layer.id);
			const isTerminus = decision?.layer === layer.id;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: cn("relative rounded-lg px-3 py-3 transition-colors duration-200", on ? denied && isTerminus ? "bg-destructive/10 shadow-[0_0_0_1px_rgba(196,136,132,0.35)]" : "bg-secondary shadow-[0_0_0_1px_rgba(197,205,212,0.22)]" : "bg-card shadow-[0_0_0_1px_rgba(255,255,255,0.06)]"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-[10px] tracking-wide text-muted-foreground uppercase",
							children: String(index).padStart(2, "0")
						}), isTerminus ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("font-mono text-[10px] tracking-wide uppercase", denied ? "text-destructive" : "text-ok"),
							children: denied ? "deny" : "exec"
						}) : null]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: cn("mt-2 text-sm font-medium", on ? "text-foreground" : "text-subtle"),
						children: layerLabel(layer.id)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 text-[11px] text-muted-foreground",
						children: layer.caption
					})
				]
			}, layer.id);
		})
	});
}
function DispatchPanel({ lockedNodeId }) {
	const nodes = useLab((s) => s.nodes);
	const selectedNodeId = useLab((s) => s.selectedNodeId);
	const lastRoute = useLab((s) => s.lastRoute);
	const dispatch = useLab((s) => s.dispatch);
	const selectNode = useLab((s) => s.selectNode);
	const nodeId = lockedNodeId ?? selectedNodeId;
	const [playbookId, setPlaybookId] = (0, import_react.useState)(PLAYBOOKS[0].id);
	const node = nodes.find((n) => n.id === nodeId);
	const playbook = playbookById(playbookId);
	const preview = (0, import_react.useMemo)(() => {
		if (!playbook || !node) return null;
		return routeTask(playbook, node);
	}, [playbook, node]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2",
				children: [!lockedNodeId ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "node",
						children: "Agent node"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: nodeId,
						onValueChange: selectNode,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							id: "node",
							"aria-label": "Agent node",
							className: "scroll-mt-20",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: nodes.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
							value: n.id,
							children: [
								n.name,
								" · ",
								n.id
							]
						}, n.id)) })]
					})]
				}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "playbook",
						children: "Playbook"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: playbookId,
						onValueChange: setPlaybookId,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							id: "playbook",
							"aria-label": "Playbook",
							className: "scroll-mt-20",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: PLAYBOOKS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: p.id,
							children: p.name
						}, p.id)) })]
					})]
				})]
			}),
			playbook ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-lg bg-secondary p-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayerChip, { layer: playbook.requiredLayer }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-muted-foreground",
							children: playbook.category
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-foreground",
						children: playbook.summary
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs text-muted-foreground",
						children: playbook.rationale
					})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayerPath, { decision: lastRoute ?? preview }),
			preview ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs text-muted-foreground",
				children: [preview.allowed ? "Will execute. " : "Will deny. ", preview.reason]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "w-full sm:w-auto",
				disabled: !node || !playbook,
				onClick: () => {
					if (playbook && node) dispatch(playbook.id, node.id);
				},
				children: "Dispatch through OpenVolo"
			})
		]
	});
}
//#endregion
export { LayerPath as n, DispatchPanel as t };
