import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { l as layerLabel, s as cn } from "./router-CN8DFfae.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/primitives-6gdyDI7-.js
var import_jsx_runtime = require_jsx_runtime();
function StatusDot({ status }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex items-center gap-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("size-1.5 rounded-full", status === "online" ? "bg-ok" : status === "busy" ? "bg-warn" : status === "idle" ? "bg-muted-foreground" : "bg-subtle") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-[11px] tracking-wide text-muted-foreground uppercase",
			children: status
		})]
	});
}
function LayerChip({ layer }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[10px] tracking-wide uppercase", layer === "shizuku" ? "text-ok border-ok/30 bg-ok/10" : layer === "magisk" ? "text-warn border-warn/30 bg-warn/10" : layer === "zygisk" ? "text-destructive border-destructive/30 bg-destructive/10" : "text-muted-foreground border-border bg-secondary"),
		children: layerLabel(layer)
	});
}
function Kpi({ label, value, hint }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-w-0 flex-col gap-1 rounded-lg bg-secondary px-3 py-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-[11px] tracking-wide text-muted-foreground uppercase",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-mono text-lg leading-none font-medium tabular-nums",
				children: value
			}),
			hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-[11px] text-subtle",
				children: hint
			}) : null
		]
	});
}
function MiniBars({ values, tone = "fg" }) {
	const max = Math.max(1, ...values);
	const fill = tone === "ok" ? "bg-ok" : tone === "warn" ? "bg-warn" : "bg-primary/70";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex h-8 items-end gap-px",
		children: values.slice(-18).map((v, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: cn("w-1 min-h-px rounded-sm", fill),
			style: { height: `${Math.max(8, v / max * 100)}%` }
		}, i))
	});
}
//#endregion
export { StatusDot as i, LayerChip as n, MiniBars as r, Kpi as t };
