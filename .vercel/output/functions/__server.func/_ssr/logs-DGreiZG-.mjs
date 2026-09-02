import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { c as formatClock, r as useLab, s as cn, u as playbookById } from "./router-CN8DFfae.mjs";
import { a as Label, c as SelectItem, i as CardTitle, l as SelectTrigger, n as CardContent, o as Select, r as CardHeader, s as SelectContent, t as Card, u as SelectValue } from "./select-fUGXiyA3.mjs";
import { n as LayerChip } from "./primitives-6gdyDI7-.mjs";
import { t as Badge } from "./badge-BWouvcW-.mjs";
import { t as ActivityFeed } from "./activity-Bk9IPsTD.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/logs-DGreiZG-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STATUS_VARIANT = {
	queued: "default",
	routing: "warn",
	executing: "warn",
	ok: "ok",
	denied: "danger",
	failed: "danger"
};
function JournalView() {
	const tasks = useLab((s) => s.tasks);
	const nodes = useLab((s) => s.nodes);
	const [layer, setLayer] = (0, import_react.useState)("all");
	const [status, setStatus] = (0, import_react.useState)("all");
	const [openId, setOpenId] = (0, import_react.useState)(null);
	const filtered = (0, import_react.useMemo)(() => tasks.filter((t) => {
		if (layer !== "all" && t.layer !== layer) return false;
		if (status !== "all" && t.status !== status) return false;
		return true;
	}), [
		tasks,
		layer,
		status
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase",
						children: "Execution journal"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 text-3xl font-medium tracking-tight",
						children: "IPC traces"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted-foreground",
						children: "Every dispatch is classified by OpenVolo, then executed or denied at the correct layer. Open a task to inspect the binder path."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Layer" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: layer,
						onValueChange: (v) => setLayer(v),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							"aria-label": "Filter layer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "all",
								children: "All layers"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "openvolo",
								children: "OpenVolo"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "shizuku",
								children: "Shizuku"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "magisk",
								children: "MagiskSU"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "zygisk",
								children: "Zygisk"
							})
						] })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Status" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: status,
						onValueChange: (v) => setStatus(v),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							"aria-label": "Filter status",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "all",
								children: "All statuses"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "ok",
								children: "ok"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "denied",
								children: "denied"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "executing",
								children: "executing"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "queued",
								children: "queued"
							})
						] })]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Tasks" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "No tasks yet. Dispatch a playbook from Command."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "flex flex-col gap-2",
					children: filtered.map((task) => {
						const playbook = playbookById(task.playbookId);
						const node = nodes.find((n) => n.id === task.nodeId);
						const open = openId === task.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setOpenId(open ? null : task.id),
							className: cn("w-full rounded-lg bg-secondary px-3 py-3 text-left transition-colors duration-150", open && "shadow-[0_0_0_1px_rgba(197,205,212,0.28)]"),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono text-[11px] text-subtle",
										children: task.id
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayerChip, { layer: task.layer }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
											variant: STATUS_VARIANT[task.status],
											children: task.status
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm",
									children: playbook?.name ?? task.playbookId
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										node?.name ?? task.nodeId,
										" · ",
										formatClock(task.createdAt)
									]
								})
							]
						}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
							className: "mt-1 flex flex-col gap-1 rounded-lg bg-background p-3 font-mono text-[11px] text-ok",
							children: [
								task.trace.map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									formatClock(step.at),
									"  [",
									step.layer,
									"]  ",
									step.message
								] }, `${task.id}-${i}`)),
								task.result ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "text-foreground",
									children: ["result  ", task.result]
								}) : null,
								task.denyReason ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "text-destructive",
									children: ["deny  ", task.denyReason]
								}) : null
							]
						}) : null] }, task.id);
					})
				}) })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Event stream" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActivityFeed, { limit: 16 }) })] })]
			})
		]
	});
}
function LogsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JournalView, {});
}
//#endregion
export { LogsPage as component };
