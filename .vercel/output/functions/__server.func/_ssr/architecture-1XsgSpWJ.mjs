import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { o as POLICY_RULES, r as useLab, s as cn } from "./router-CN8DFfae.mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./select-fUGXiyA3.mjs";
import { n as LayerPath, t as DispatchPanel } from "./dispatch-panel-LBTBfWMe.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/architecture-1XsgSpWJ.js
var import_jsx_runtime = require_jsx_runtime();
var STACK = [
	{
		id: "phoneclaw",
		title: "PhoneCLAW",
		body: "Telephony, notification listeners, and accessibility services. Talks only to OpenVolo."
	},
	{
		id: "openvolo",
		title: "OpenVolo local bridge",
		body: "Classifies every task, applies policy, and journals the IPC path. Agent workers never call Shizuku or Magisk directly."
	},
	{
		id: "split",
		title: "Execution boundary",
		body: "Shizuku for production privileged IPC. MagiskSU / Zygisk only when the playbook crosses a root or process-start boundary."
	}
];
function ArchitectureView() {
	const lastRoute = useLab((s) => s.lastRoute);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase",
						children: "Integration vectors"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 text-3xl font-medium tracking-tight",
						children: "Privilege architecture"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted-foreground",
						children: "OpenVolo is the secure local bridge. Shizuku is the default production path. Magisk and Zygisk stay reserved for lab devices that actually need them."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-col gap-2",
				children: STACK.map((layer, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: cn("rounded-xl bg-card px-4 py-4 shadow-[0_0_0_1px_rgba(255,255,255,0.08)]", i === 1 && "shadow-[0_0_0_1px_rgba(197,205,212,0.28)]"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-[10px] tracking-wide text-subtle uppercase",
							children: String(i + 1).padStart(2, "0")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-1 text-base font-medium",
							children: layer.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 max-w-2xl text-sm text-muted-foreground",
							children: layer.body
						})
					]
				}, layer.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Shizuku vector" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "flex flex-col gap-3 text-sm text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Persistent privileged IPC started via ADB or root. OpenVolo uses it for telemetry, intent dispatch, and PhoneCLAW services without MagiskSU on every call." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "flex list-disc flex-col gap-1 pl-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Binder transact to system APIs (battery, packages, telephony state)" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Notification listener bind without a settings prompt on lab devices" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Accessibility window dumps for automation" })
						]
					})]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Magisk & Zygisk vector" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "flex flex-col gap-3 text-sm text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Lowest OS boundary. OpenVolo only promotes a task here when Shizuku cannot satisfy the playbook." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "flex list-disc flex-col gap-1 pl-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "MagiskSU: overlay mounts, kernel logs, persistent helper daemons" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Zygisk: process-start observers (lab stubs, no bytecode injection)" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Denied on production nodes that do not carry Magisk" })
						]
					})]
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Policy" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
				className: "grid gap-3 md:grid-cols-2",
				children: POLICY_RULES.map((rule) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-lg bg-secondary p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-medium",
						children: rule.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: rule.body
					})]
				}, rule.id))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Live path" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "flex flex-col gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayerPath, { decision: lastRoute }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DispatchPanel, {})]
			})] })
		]
	});
}
function ArchitecturePage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArchitectureView, {});
}
//#endregion
export { ArchitecturePage as component };
