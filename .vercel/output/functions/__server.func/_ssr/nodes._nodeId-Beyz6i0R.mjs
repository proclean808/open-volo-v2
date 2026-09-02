import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { i as Button, n as Route, r as useLab } from "./router-CN8DFfae.mjs";
import { a as Label, i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./select-fUGXiyA3.mjs";
import { i as StatusDot, n as LayerChip, t as Kpi } from "./primitives-6gdyDI7-.mjs";
import { t as DispatchPanel } from "./dispatch-panel-LBTBfWMe.mjs";
import { t as Badge } from "./badge-BWouvcW-.mjs";
import { t as TelemetryChart } from "./telemetry-chart-CSpJtDqZ.mjs";
import { t as Switch } from "./switch-DTnSOEtj.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/nodes._nodeId-Beyz6i0R.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PrivilegeRow({ title, detail, action }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between gap-3 rounded-lg bg-secondary px-3 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium",
				children: title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted-foreground",
				children: detail
			})]
		}), action]
	});
}
function NodeInspector({ node }) {
	const startShizukuPairing = useLab((s) => s.startShizukuPairing);
	const unbindShizuku = useLab((s) => s.unbindShizuku);
	const grantMagisk = useLab((s) => s.grantMagisk);
	const revokeMagisk = useLab((s) => s.revokeMagisk);
	const setZygisk = useLab((s) => s.setZygisk);
	const setPhoneclaw = useLab((s) => s.setPhoneclaw);
	const pairingNodeId = useLab((s) => s.pairingNodeId);
	const pairingCode = useLab((s) => s.pairingCode);
	const pairingLeft = useLab((s) => s.pairingLeft);
	const shizukuBound = node.privilege.shizuku === "bound";
	const magiskPresent = node.privilege.magisk !== "absent";
	const pairing = pairingNodeId === node.id;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-2xl font-medium tracking-tight",
						children: node.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusDot, { status: node.status })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 font-mono text-xs text-muted-foreground",
					children: [
						node.id,
						" · ",
						node.codename,
						" · Android ",
						node.android,
						" (API ",
						node.api,
						") · ",
						node.abi
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					variant: node.profile === "lab" || node.profile === "dev" ? "warn" : "default",
					children: node.profile
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-2xl text-sm text-muted-foreground",
				children: node.notes
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-2 lg:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "CPU",
						value: `${node.telemetry.cpu}%`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Memory",
						value: `${node.telemetry.mem.toFixed(1)}`,
						hint: `of ${node.telemetry.memTotal} GB`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Battery",
						value: `${node.telemetry.battery}%`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Intents",
						value: `${node.telemetry.intentsPerMin}`,
						hint: "per minute"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Live telemetry" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TelemetryChart, { node }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs text-subtle",
				children: "Steel = CPU · Sage = intents/min"
			})] })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Privilege stack" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "flex flex-col gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrivilegeRow, {
						title: "OpenVolo",
						detail: "Local bridge is always present on a reachable node.",
						action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayerChip, { layer: "openvolo" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrivilegeRow, {
						title: "Shizuku",
						detail: pairing ? `ADB pairing ${pairingCode} · ${pairingLeft}s` : shizukuBound ? `Bound uid ${node.shizukuUid} · ${node.shizukuVersion}` : node.privilege.shizuku === "adb-pending" ? "Server ADB-pending" : "Unbound",
						action: node.status === "offline" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-subtle",
							children: "offline"
						}) : shizukuBound ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "sm",
							onClick: () => unbindShizuku(node.id),
							children: "Unbind"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							onClick: () => startShizukuPairing(node.id),
							disabled: pairing,
							children: pairing ? "Pairing" : "Start via ADB"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrivilegeRow, {
						title: "MagiskSU",
						detail: !magiskPresent ? "Not installed on this device" : node.privilege.magiskSu ? "Granted to OpenVolo" : "Present, not granted",
						action: !magiskPresent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-subtle",
							children: "absent"
						}) : node.privilege.magiskSu ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "sm",
							onClick: () => revokeMagisk(node.id),
							children: "Revoke"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							onClick: () => grantMagisk(node.id),
							children: "Grant MagiskSU"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrivilegeRow, {
						title: "Zygisk",
						detail: node.privilege.magisk === "zygisk-active" ? "Observer path armed. No bytecode injection in this PoC." : magiskPresent ? "Inactive" : "Requires Magisk",
						action: magiskPresent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
							checked: node.privilege.magisk === "zygisk-active",
							onCheckedChange: (v) => setZygisk(node.id, v),
							disabled: !node.privilege.magiskSu,
							"aria-label": "Toggle Zygisk"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-subtle",
							children: "n/a"
						})
					})
				]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "PhoneCLAW modules" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "flex flex-col gap-3",
				children: [!shizukuBound ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Bind Shizuku before enabling PhoneCLAW services."
				}) : null, [
					{
						key: "telephony",
						label: "Telephony"
					},
					{
						key: "notifications",
						label: "Notifications"
					},
					{
						key: "accessibility",
						label: "Accessibility"
					}
				].map((mod) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: `pc-${mod.key}`,
						className: "text-sm text-foreground",
						children: mod.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
						id: `pc-${mod.key}`,
						checked: node.phoneclaw[mod.key],
						disabled: !shizukuBound,
						onCheckedChange: (v) => setPhoneclaw(node.id, mod.key, v)
					})]
				}, mod.key))]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Dispatch to this node" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DispatchPanel, { lockedNodeId: node.id }) })] })
		]
	});
}
function NodePage() {
	const { nodeId } = Route.useParams();
	const node = useLab((s) => s.nodes.find((n) => n.id === nodeId));
	const selectNode = useLab((s) => s.selectNode);
	(0, import_react.useEffect)(() => {
		selectNode(nodeId);
	}, [nodeId, selectNode]);
	if (!node) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col items-start gap-3 py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-xl font-medium",
				children: "Node not found"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted-foreground",
				children: [
					"No agent is enrolled under ",
					nodeId,
					"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "outline",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					children: "Back to command"
				})
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NodeInspector, { node });
}
//#endregion
export { NodePage as component };
