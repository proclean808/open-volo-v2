import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { s as cn } from "./router-CN8DFfae.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/switch-DTnSOEtj.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Switch = import_react.forwardRef(({ className, checked = false, onCheckedChange, disabled, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		role: "switch",
		"aria-checked": checked,
		disabled,
		ref,
		onClick: () => {
			if (disabled) return;
			onCheckedChange?.(!checked);
		},
		className: cn("relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border border-border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/70 disabled:cursor-not-allowed disabled:opacity-40 after:absolute after:-inset-2", checked ? "bg-primary" : "bg-secondary", className),
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("pointer-events-none block size-5 rounded-full shadow-sm transition-transform duration-150", checked ? "translate-x-6 bg-primary-foreground" : "translate-x-1 bg-foreground") })
	});
});
Switch.displayName = "Switch";
//#endregion
export { Switch as t };
