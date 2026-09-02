import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { a as ResponsiveContainer, i as Line, n as YAxis, o as Tooltip, r as XAxis, t as LineChart } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/telemetry-chart-CSpJtDqZ.js
var import_jsx_runtime = require_jsx_runtime();
function TelemetryChart({ node }) {
	const data = node.telemetry.cpuHistory.map((cpu, i) => ({
		i,
		cpu,
		intents: node.telemetry.intentHistory[i] ?? 0
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-48 w-full",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
				data,
				margin: {
					top: 8,
					right: 8,
					left: 0,
					bottom: 0
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						dataKey: "i",
						hide: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
						hide: true,
						domain: [0, 80]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
						contentStyle: {
							background: "#161618",
							border: "1px solid #2a2a30",
							borderRadius: 8,
							fontSize: 12,
							color: "#ececef"
						},
						labelFormatter: (v) => `sample ${v}`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
						type: "monotone",
						dataKey: "cpu",
						stroke: "#c5cdd4",
						strokeWidth: 1.5,
						dot: false,
						isAnimationActive: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
						type: "monotone",
						dataKey: "intents",
						stroke: "#8fad96",
						strokeWidth: 1.5,
						dot: false,
						isAnimationActive: false
					})
				]
			})
		})
	});
}
//#endregion
export { TelemetryChart as t };
