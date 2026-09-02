import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { c as formatClock, r as useLab, s as cn } from "./router-CN8DFfae.mjs";
import { n as LayerChip } from "./primitives-6gdyDI7-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/activity-Bk9IPsTD.js
var import_jsx_runtime = require_jsx_runtime();
function ActivityFeed({ limit = 8 }) {
	const events = useLab((s) => s.events);
	if (events.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted-foreground",
		children: "No events yet."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
		className: "flex flex-col gap-2",
		children: events.slice(0, limit).map((event) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "flex flex-col gap-1 rounded-lg bg-secondary px-3 py-2.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono text-[11px] text-subtle tabular-nums",
					children: formatClock(event.at)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayerChip, { layer: event.layer })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: cn("text-sm", event.kind === "deny" ? "text-destructive" : event.kind === "warn" ? "text-warn" : "text-foreground"),
				children: event.message
			})]
		}, event.id))
	});
}
//#endregion
export { ActivityFeed as t };
