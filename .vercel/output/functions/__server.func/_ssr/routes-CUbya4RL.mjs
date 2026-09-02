import { v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { r as useLab, s as cn } from "./router-CN8DFfae.mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./select-fUGXiyA3.mjs";
import { i as StatusDot, r as MiniBars, t as Kpi } from "./primitives-6gdyDI7-.mjs";
import { t as DispatchPanel } from "./dispatch-panel-LBTBfWMe.mjs";
import { t as ActivityFeed } from "./activity-Bk9IPsTD.mjs";
import { t as TelemetryChart } from "./telemetry-chart-CSpJtDqZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CUbya4RL.js
var import_jsx_runtime = require_jsx_runtime();
function privilegeTag(node) {
	if (node.privilege.magisk === "zygisk-active") return "Zygisk";
	if (node.privilege.magiskSu) return "MagiskSU";
	if (node.privilege.shizuku === "bound") return "Shizuku";
	if (node.privilege.shizuku === "adb-pending") return "ADB pending";
	if (node.privilege.magisk === "present") return "Magisk idle";
	return "Unprivileged";
}
function FleetList() {
	const nodes = useLab((s) => s.nodes);
	const selected = useLab((s) => s.selectedNodeId);
	const selectNode = useLab((s) => s.selectNode);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "flex flex-col gap-2",
		children: nodes.map((node) => {
			const active = node.id === selected;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/nodes/$nodeId",
				params: { nodeId: node.id },
				onClick: () => selectNode(node.id),
				className: cn("block rounded-xl p-3 no-underline transition-[box-shadow,background-color] duration-150", active ? "bg-secondary shadow-[0_0_0_1px_rgba(197,205,212,0.28)]" : "bg-card shadow-[0_0_0_1px_rgba(255,255,255,0.08)] hover:shadow-[0_0_0_1px_rgba(255,255,255,0.14)]"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-sm font-medium text-foreground",
							children: node.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-[11px] text-subtle",
							children: node.id
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusDot, { status: node.status })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex items-end justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] tracking-wide text-muted-foreground uppercase",
							children: privilegeTag(node)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-0.5 font-mono text-[11px] text-subtle tabular-nums",
							children: [
								"cpu ",
								node.telemetry.cpu,
								"% · bat ",
								node.telemetry.battery,
								"%"
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniBars, { values: node.telemetry.cpuHistory })]
				})]
			}) }, node.id);
		})
	});
}
function Home() {
	const nodes = useLab((s) => s.nodes);
	const tasks = useLab((s) => s.tasks);
	const selectedNodeId = useLab((s) => s.selectedNodeId);
	const selected = nodes.find((n) => n.id === selectedNodeId) ?? nodes[0];
	const online = nodes.filter((n) => n.status === "online" || n.status === "busy").length;
	const shizuku = nodes.filter((n) => n.privilege.shizuku === "bound").length;
	const magisk = nodes.filter((n) => n.privilege.magiskSu).length;
	const zygisk = nodes.filter((n) => n.privilege.magisk === "zygisk-active").length;
	const denied = tasks.filter((t) => t.status === "denied").length;
	const ok = tasks.filter((t) => t.status === "ok").length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase",
							children: "Command center"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-2 text-3xl font-medium tracking-tight",
							children: "Agent fleet"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-muted-foreground",
							children: "Simulated OpenVolo bridge for PhoneCLAW nodes. Dispatch playbooks and watch policy route them through Shizuku, MagiskSU, or Zygisk. No physical device is attached."
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-2 lg:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Reachable",
						value: `${online}`,
						hint: `${nodes.length} enrolled`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Shizuku",
						value: `${shizuku}`,
						hint: "production path"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "MagiskSU",
						value: `${magisk}`,
						hint: `${zygisk} Zygisk`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Tasks",
						value: `${ok}`,
						hint: denied ? `${denied} denied` : "none denied"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "flex flex-col gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-medium",
						children: "Nodes"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FleetList, {})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: selected ? `${selected.name} telemetry` : "Telemetry" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TelemetryChart, { node: selected }) : null })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Dispatch" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DispatchPanel, {}) })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Activity" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActivityFeed, { limit: 6 }) })] })
					]
				})]
			})
		]
	});
}
//#endregion
export { Home as component };
