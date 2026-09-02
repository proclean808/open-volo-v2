import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { s as cn } from "./router-CN8DFfae.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/badge-BWouvcW-.js
var import_jsx_runtime = require_jsx_runtime();
var badgeVariants = cva("inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium tracking-wide uppercase", {
	variants: { variant: {
		default: "border-border bg-secondary text-muted-foreground",
		ok: "border-ok/30 bg-ok/10 text-ok",
		warn: "border-warn/30 bg-warn/10 text-warn",
		danger: "border-destructive/30 bg-destructive/10 text-destructive",
		solid: "border-transparent bg-primary text-primary-foreground"
	} },
	defaultVariants: { variant: "default" }
});
function Badge({ className, variant, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn(badgeVariants({ variant }), className),
		...props
	});
}
//#endregion
export { Badge as t };
