import { i as __toESM } from "../_runtime.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { _ as createRootRoute, d as useRouterState, g as createFileRoute, h as lazyRouteComponent, l as Scripts, m as Outlet, p as createRouter, u as HeadContent, v as Link, y as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as Slot, s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { i as Menu, n as TriangleAlert, r as RotateCcw, t as X } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
import { a as DialogPortal, i as DialogOverlay, n as DialogClose, o as DialogTitle, r as DialogContent, s as DialogTrigger, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { n as Portal, r as Provider, t as Content2 } from "../_libs/radix-ui__react-tooltip.mjs";
import { t as create } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/domain-CJlu5GQl.js
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function formatClock(seconds) {
	const h = Math.floor(seconds / 3600);
	const m = Math.floor(seconds % 3600 / 60);
	const s = seconds % 60;
	const pad = (n) => n.toString().padStart(2, "0");
	return `T+${pad(h)}:${pad(m)}:${pad(s)}`;
}
var PLAYBOOKS = [
	{
		id: "pb-thermal",
		name: "Capture thermal telemetry",
		summary: "Read battery, thermal zones, and binder stats through Shizuku IPC.",
		category: "telemetry",
		requiredLayer: "shizuku",
		rationale: "Device telemetry is a privileged system API. Shizuku exposes it over a persistent binder without MagiskSU.",
		steps: [
			"OpenVolo accepts the task and classifies it as production telemetry",
			"Policy pins the execution layer to Shizuku (Magisk is not required)",
			"Shizuku server performs binder transact on IBatteryStats / thermal HAL",
			"Payload returns to the agent node and is stored in the local ring buffer"
		]
	},
	{
		id: "pb-intent",
		name: "Dispatch VIEW intent",
		summary: "Fire a VIEW intent from the agent worker without an interactive prompt.",
		category: "intent",
		requiredLayer: "shizuku",
		rationale: "Intent dispatch is a standard automation path. OpenVolo bridges it through Shizuku privileged IPC.",
		steps: [
			"OpenVolo serializes the intent envelope",
			"Shizuku executes ActivityManager dispatch as the privileged server UID",
			"Target activity resolves; result code returns to PhoneCLAW"
		]
	},
	{
		id: "pb-packages",
		name: "Enumerate installed packages",
		summary: "List package names via PackageManager through the Shizuku binder.",
		category: "telemetry",
		requiredLayer: "shizuku",
		rationale: "Package visibility on modern Android is gated. Shizuku is sufficient; process injection is not.",
		steps: [
			"Policy rejects Zygisk — enumeration is not a hook task",
			"Shizuku calls IPackageManager.getInstalledPackages",
			"OpenVolo returns a truncated inventory to the console"
		]
	},
	{
		id: "pb-notify",
		name: "Bind notification observer",
		summary: "Attach PhoneCLAW’s notification listener through Shizuku.",
		category: "notification",
		requiredLayer: "shizuku",
		phoneclaw: "notifications",
		rationale: "Notification listeners normally require a user prompt. PhoneCLAW uses Shizuku to bind the service for lab devices.",
		steps: [
			"OpenVolo checks PhoneCLAW notifications module is enabled",
			"Shizuku binds NotificationListenerService without a settings prompt",
			"Observer is armed; subsequent posts are mirrored into the lab journal"
		]
	},
	{
		id: "pb-a11y",
		name: "Dump accessibility window tree",
		summary: "Snapshot the current accessibility node tree for automation.",
		category: "accessibility",
		requiredLayer: "shizuku",
		phoneclaw: "accessibility",
		rationale: "Accessibility dumps are privileged but do not need kernel access. Shizuku is the production path.",
		steps: [
			"OpenVolo verifies PhoneCLAW accessibility module",
			"Shizuku queries AccessibilityManager windows",
			"Tree is serialized and returned for inspection"
		]
	},
	{
		id: "pb-radio",
		name: "Query radio and SIM state",
		summary: "Read signal, SIM, and call-state enums via telephony APIs.",
		category: "telephony",
		requiredLayer: "shizuku",
		phoneclaw: "telephony",
		rationale: "Telephony state is a privileged API. PhoneCLAW exposes it through Shizuku; Magisk is reserved for deeper hooks.",
		steps: [
			"OpenVolo verifies PhoneCLAW telephony module",
			"Shizuku reads TelephonyManager state (signal, SIM, call enum)",
			"No message bodies or audio are captured — state only"
		]
	},
	{
		id: "pb-dial",
		name: "Dispatch DIAL intent",
		summary: "Open the dialer with a prefilled number. Does not place a silent call.",
		category: "telephony",
		requiredLayer: "shizuku",
		phoneclaw: "telephony",
		rationale: "DIAL is an explicit user-visible intent. Shizuku can dispatch it; silent CALL is out of policy.",
		steps: [
			"Policy allows DIAL, denies ACTION_CALL without user confirmation",
			"Shizuku dispatches ACTION_DIAL",
			"Dialer activity is brought to the foreground"
		]
	},
	{
		id: "pb-overlay",
		name: "Mount read-only overlay (lab)",
		summary: "Mount a Magisk overlay on a read-only partition. Lab devices only.",
		category: "system",
		requiredLayer: "magisk",
		rationale: "Overlay mounts mutate the filesystem namespace. Shizuku cannot do this — MagiskSU is required.",
		steps: [
			"Policy upgrades the layer from Shizuku to MagiskSU",
			"OpenVolo confirms Magisk is present and MagiskSU is granted",
			"MagiskSU mounts the overlay; result is journaled"
		]
	},
	{
		id: "pb-selinux",
		name: "Read SELinux denials",
		summary: "Pull recent avc denials from the kernel log via MagiskSU.",
		category: "system",
		requiredLayer: "magisk",
		rationale: "dmesg/klog is a root-only surface. Reserved for Magisk; never routed through Shizuku.",
		steps: [
			"Policy requires MagiskSU",
			"MagiskSU reads kernel log (lab stub, last 12 lines)",
			"Denials are parsed and returned"
		]
	},
	{
		id: "pb-daemon",
		name: "Start MagiskSU helper daemon",
		summary: "Spawn a persistent helper under MagiskSU for long-lived lab work.",
		category: "system",
		requiredLayer: "magisk",
		rationale: "Persistent daemons that outlive the agent process sit below Shizuku’s lifetime. Magisk only.",
		steps: [
			"OpenVolo requests MagiskSU",
			"Helper daemon is forked and registered",
			"Heartbeat appears in the journal"
		]
	},
	{
		id: "pb-zygote",
		name: "Register process-start observer",
		summary: "Lab stub: observe zygote forks. Does not inject bytecode into apps.",
		category: "hook",
		requiredLayer: "zygisk",
		rationale: "Zygote-time observation needs Zygisk. OpenVolo never injects payloads from this console — observer only.",
		steps: [
			"Policy requires Zygisk (Shizuku and MagiskSU are insufficient)",
			"Zygisk module registers a process-start observer",
			"Fork events are counted; no bytecode is loaded into the target"
		]
	},
	{
		id: "pb-socket",
		name: "Attach socket monitor (lab stub)",
		summary: "Count outbound connect() from a target process. No payload capture.",
		category: "hook",
		requiredLayer: "zygisk",
		rationale: "Socket monitoring at process start is a Zygisk hook. Payload interception is disabled in this PoC.",
		steps: [
			"Zygisk confirms the target process is in the allow-list",
			"connect() counter is attached",
			"Counts stream back through OpenVolo — no bytes copied"
		]
	}
];
var POLICY_RULES = [
	{
		id: "prefer-shizuku",
		title: "Prefer Shizuku in production",
		body: "Telemetry, intent dispatch, notification listeners, and accessibility automation ride Shizuku privileged IPC. This keeps the security footprint small and avoids continuous MagiskSU."
	},
	{
		id: "reserve-magisk",
		title: "Reserve MagiskSU for overlays and root",
		body: "Magisk is required only when the task mutates a read-only namespace, needs kernel logs, or must run a persistent daemon below the Shizuku server."
	},
	{
		id: "reserve-zygisk",
		title: "Reserve Zygisk for process-start hooks",
		body: "Zygisk is an execution boundary, not a default. This PoC registers observers only — it does not inject bytecode into third-party apps."
	},
	{
		id: "openvolo-bridge",
		title: "OpenVolo is always the local bridge",
		body: "Agent workers never talk to Shizuku or Magisk directly. OpenVolo classifies, routes, and journals every task."
	},
	{
		id: "phoneclaw-modules",
		title: "PhoneCLAW modules sit on OpenVolo",
		body: "Telephony, notifications, and accessibility are PhoneCLAW services. They still execute through Shizuku unless a playbook explicitly demands Magisk or Zygisk."
	}
];
function sampleSeries(seed, base, spread, length = 24) {
	const h = Math.abs(seed.split("").reduce((acc, ch) => acc * 33 + ch.charCodeAt(0) | 0, 7));
	return Array.from({ length }, (_, i) => {
		const wave = Math.sin((i + h % 11) / 3.4) * (spread * .45);
		const step = (h + i * 13) % spread - spread / 2;
		return Math.max(2, Math.min(96, Math.round(base + wave + step * .25)));
	});
}
function createFleet() {
	return [
		{
			id: "ov-a7f3",
			name: "Pixel 8 Pro",
			codename: "husky",
			model: "Pixel 8 Pro",
			android: "15",
			api: 35,
			abi: "arm64-v8a",
			status: "online",
			privilege: {
				shizuku: "bound",
				magisk: "absent",
				magiskSu: false
			},
			phoneclaw: {
				telephony: true,
				notifications: true,
				accessibility: true
			},
			telemetry: {
				cpu: 11,
				mem: 4.2,
				memTotal: 12,
				battery: 81,
				intentsPerMin: 14,
				cpuHistory: sampleSeries("ov-a7f3-cpu", 12, 16),
				intentHistory: sampleSeries("ov-a7f3-int", 14, 10)
			},
			shizukuUid: 2e3,
			shizukuVersion: "13.5.4",
			profile: "production",
			notes: "Primary production profile. Shizuku-only; Magisk is not installed."
		},
		{
			id: "ov-b21c",
			name: "Pixel 7a",
			codename: "lynx",
			model: "Pixel 7a",
			android: "14",
			api: 34,
			abi: "arm64-v8a",
			status: "idle",
			privilege: {
				shizuku: "bound",
				magisk: "present",
				magiskSu: true
			},
			phoneclaw: {
				telephony: true,
				notifications: true,
				accessibility: false
			},
			telemetry: {
				cpu: 6,
				mem: 3.1,
				memTotal: 8,
				battery: 64,
				intentsPerMin: 4,
				cpuHistory: sampleSeries("ov-b21c-cpu", 7, 12),
				intentHistory: sampleSeries("ov-b21c-int", 5, 8)
			},
			shizukuUid: 2e3,
			shizukuVersion: "13.5.4",
			profile: "lab",
			notes: "Lab device with MagiskSU granted. Zygisk is off — Magisk tasks allowed, hooks denied."
		},
		{
			id: "ov-c90e",
			name: "Galaxy S24",
			codename: "e1q",
			model: "SM-S921U",
			android: "14",
			api: 34,
			abi: "arm64-v8a",
			status: "idle",
			privilege: {
				shizuku: "adb-pending",
				magisk: "absent",
				magiskSu: false
			},
			phoneclaw: {
				telephony: false,
				notifications: false,
				accessibility: false
			},
			telemetry: {
				cpu: 3,
				mem: 5.4,
				memTotal: 12,
				battery: 92,
				intentsPerMin: 0,
				cpuHistory: sampleSeries("ov-c90e-cpu", 4, 8),
				intentHistory: sampleSeries("ov-c90e-int", 1, 4)
			},
			shizukuUid: null,
			shizukuVersion: null,
			profile: "production",
			notes: "Shizuku server has not been started. Bind via ADB before dispatching."
		},
		{
			id: "ov-d44a",
			name: "Nothing Phone (2)",
			codename: "Pong",
			model: "A065",
			android: "15",
			api: 35,
			abi: "arm64-v8a",
			status: "online",
			privilege: {
				shizuku: "bound",
				magisk: "zygisk-active",
				magiskSu: true
			},
			phoneclaw: {
				telephony: true,
				notifications: true,
				accessibility: true
			},
			telemetry: {
				cpu: 18,
				mem: 6.8,
				memTotal: 12,
				battery: 47,
				intentsPerMin: 22,
				cpuHistory: sampleSeries("ov-d44a-cpu", 18, 20),
				intentHistory: sampleSeries("ov-d44a-int", 20, 14)
			},
			shizukuUid: 2e3,
			shizukuVersion: "13.6.0",
			profile: "lab",
			notes: "Full lab stack: Shizuku + MagiskSU + Zygisk. Use for hook playbooks."
		},
		{
			id: "ov-e18f",
			name: "OnePlus 12",
			codename: "waffle",
			model: "CPH2583",
			android: "15",
			api: 35,
			abi: "arm64-v8a",
			status: "idle",
			privilege: {
				shizuku: "unbound",
				magisk: "present",
				magiskSu: false
			},
			phoneclaw: {
				telephony: false,
				notifications: false,
				accessibility: false
			},
			telemetry: {
				cpu: 5,
				mem: 7.1,
				memTotal: 16,
				battery: 55,
				intentsPerMin: 0,
				cpuHistory: sampleSeries("ov-e18f-cpu", 5, 10),
				intentHistory: sampleSeries("ov-e18f-int", 1, 3)
			},
			shizukuUid: null,
			shizukuVersion: null,
			profile: "lab",
			notes: "Magisk is installed but MagiskSU is not granted. Shizuku is unbound."
		},
		{
			id: "ov-f03b",
			name: "Pixel 6 (GrapheneOS)",
			codename: "oriole",
			model: "Pixel 6",
			android: "15",
			api: 35,
			abi: "arm64-v8a",
			status: "online",
			privilege: {
				shizuku: "bound",
				magisk: "absent",
				magiskSu: false
			},
			phoneclaw: {
				telephony: false,
				notifications: true,
				accessibility: true
			},
			telemetry: {
				cpu: 9,
				mem: 3.8,
				memTotal: 8,
				battery: 73,
				intentsPerMin: 7,
				cpuHistory: sampleSeries("ov-f03b-cpu", 9, 12),
				intentHistory: sampleSeries("ov-f03b-int", 7, 8)
			},
			shizukuUid: 2e3,
			shizukuVersion: "13.5.4",
			profile: "hardened",
			notes: "Hardened production node. Telephony module disabled by policy. Magisk blocked."
		},
		{
			id: "ov-g77d",
			name: "Emulator API 35",
			codename: "sdk_gphone64",
			model: "Android Emulator",
			android: "15",
			api: 35,
			abi: "x86_64",
			status: "busy",
			privilege: {
				shizuku: "bound",
				magisk: "zygisk-active",
				magiskSu: true
			},
			phoneclaw: {
				telephony: true,
				notifications: true,
				accessibility: true
			},
			telemetry: {
				cpu: 34,
				mem: 5.5,
				memTotal: 8,
				battery: 100,
				intentsPerMin: 41,
				cpuHistory: sampleSeries("ov-g77d-cpu", 32, 22),
				intentHistory: sampleSeries("ov-g77d-int", 38, 18)
			},
			shizukuUid: 2e3,
			shizukuVersion: "13.6.0",
			profile: "dev",
			notes: "CI emulator with the full stack. Safe to fire hook playbooks."
		},
		{
			id: "ov-h55a",
			name: "Z Fold 5",
			codename: "q5q",
			model: "SM-F946U",
			android: "14",
			api: 34,
			abi: "arm64-v8a",
			status: "offline",
			privilege: {
				shizuku: "unbound",
				magisk: "absent",
				magiskSu: false
			},
			phoneclaw: {
				telephony: false,
				notifications: false,
				accessibility: false
			},
			telemetry: {
				cpu: 0,
				mem: 0,
				memTotal: 12,
				battery: 12,
				intentsPerMin: 0,
				cpuHistory: sampleSeries("ov-h55a-cpu", 2, 4),
				intentHistory: sampleSeries("ov-h55a-int", 0, 2)
			},
			shizukuUid: null,
			shizukuVersion: null,
			profile: "production",
			notes: "Unreachable. Last seen 6h ago."
		}
	];
}
function playbookById(id) {
	return PLAYBOOKS.find((p) => p.id === id);
}
function routeTask(playbook, node) {
	const path = ["openvolo"];
	const required = playbook.requiredLayer;
	path.push(required === "zygisk" ? "zygisk" : required);
	if (node.status === "offline") return {
		playbookId: playbook.id,
		nodeId: node.id,
		layer: "openvolo",
		allowed: false,
		reason: "Node is offline. OpenVolo cannot bridge to a disconnected agent.",
		path: ["openvolo"]
	};
	if (playbook.phoneclaw && !node.phoneclaw[playbook.phoneclaw]) return {
		playbookId: playbook.id,
		nodeId: node.id,
		layer: "openvolo",
		allowed: false,
		reason: `PhoneCLAW ${playbook.phoneclaw} module is disabled on this node.`,
		path: ["openvolo"]
	};
	if (required === "shizuku") {
		if (node.privilege.shizuku !== "bound") return {
			playbookId: playbook.id,
			nodeId: node.id,
			layer: "shizuku",
			allowed: false,
			reason: node.privilege.shizuku === "adb-pending" ? "Shizuku server is ADB-pending. Start the server, then retry." : "Shizuku is unbound. Bind via ADB or Magisk before dispatching production tasks.",
			path: ["openvolo", "shizuku"]
		};
		return {
			playbookId: playbook.id,
			nodeId: node.id,
			layer: "shizuku",
			allowed: true,
			reason: "Routed to Shizuku. Magisk is not required for this playbook and will not be invoked.",
			path: ["openvolo", "shizuku"]
		};
	}
	if (required === "magisk") {
		if (node.privilege.magisk === "absent") return {
			playbookId: playbook.id,
			nodeId: node.id,
			layer: "magisk",
			allowed: false,
			reason: "Magisk is absent. Overlay, klog, and daemon playbooks are reserved for MagiskSU lab devices.",
			path: ["openvolo", "magisk"]
		};
		if (!node.privilege.magiskSu) return {
			playbookId: playbook.id,
			nodeId: node.id,
			layer: "magisk",
			allowed: false,
			reason: "Magisk is present but MagiskSU is not granted to OpenVolo.",
			path: ["openvolo", "magisk"]
		};
		return {
			playbookId: playbook.id,
			nodeId: node.id,
			layer: "magisk",
			allowed: true,
			reason: "Shizuku is insufficient for this boundary. Routed to MagiskSU as a reserved lab path.",
			path: ["openvolo", "magisk"]
		};
	}
	if (node.privilege.magisk !== "zygisk-active") return {
		playbookId: playbook.id,
		nodeId: node.id,
		layer: "zygisk",
		allowed: false,
		reason: node.privilege.magisk === "absent" ? "Zygisk requires Magisk. This node has no Magisk installation." : "Zygisk is not active. Enable Zygisk on this lab device, then retry.",
		path: ["openvolo", "zygisk"]
	};
	return {
		playbookId: playbook.id,
		nodeId: node.id,
		layer: "zygisk",
		allowed: true,
		reason: "Routed to Zygisk. Observer-only lab stub — no bytecode is injected into the target process.",
		path: ["openvolo", "zygisk"]
	};
}
function layerLabel(layer) {
	switch (layer) {
		case "openvolo": return "OpenVolo";
		case "shizuku": return "Shizuku";
		case "magisk": return "MagiskSU";
		case "zygisk": return "Zygisk";
	}
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/router-CN8DFfae.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: error.message || "An unexpected error occurred. Try reloading the page."
			})
		]
	});
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	if (typeof window === "undefined") return () => {};
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	const parentOrigin = resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		if (envelope.data.type === "hello") {
			if (!HelloSchema.safeParse(event.data).success) return;
			announce();
			return;
		}
		if (envelope.data.type === "navigate") {
			const parsed = NavigateSchema.safeParse(event.data);
			if (!parsed.success) return;
			navigate(parsed.data.path);
			queueMicrotask(reportLocation);
			return;
		}
		if (envelope.data.type === "history") {
			const parsed = HistorySchema.safeParse(event.data);
			if (!parsed.success) return;
			if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
			window.history.go(parsed.data.delta);
		}
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-[opacity,transform,background-color,color,box-shadow] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/70 disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:not-disabled:scale-[0.96]", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground hover:opacity-90",
			secondary: "bg-secondary text-secondary-foreground hover:bg-accent",
			outline: "border border-border bg-transparent text-foreground hover:bg-secondary",
			ghost: "text-muted-foreground hover:bg-secondary hover:text-foreground",
			destructive: "bg-destructive text-background hover:opacity-90"
		},
		size: {
			default: "h-11 px-4",
			sm: "h-9 rounded-sm px-3 text-xs",
			lg: "h-12 px-5",
			icon: "size-11",
			"icon-sm": "size-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
var Sheet = Dialog;
var SheetTrigger = DialogTrigger;
var SheetPortal = DialogPortal;
var SheetOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {
	ref,
	className: cn("fixed inset-0 z-50 bg-background/80", className),
	...props
}));
SheetOverlay.displayName = DialogOverlay.displayName;
var SheetContent = import_react.forwardRef(({ className, children, side = "right", ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
	ref,
	className: cn("fixed z-50 flex h-full w-[min(20rem,88vw)] flex-col bg-card shadow-[0_0_0_1px_rgba(255,255,255,0.08)]", side === "left" ? "inset-y-0 left-0" : "inset-y-0 right-0", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute top-3 right-3 rounded-sm p-2 text-muted-foreground hover:text-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
SheetContent.displayName = DialogContent.displayName;
function SheetHeader({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("p-5 pr-12", className),
		...props
	});
}
var SheetTitle = DialogTitle;
var TooltipProvider = Provider;
var TooltipContent = import_react.forwardRef(({ className, sideOffset = 6, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
	ref,
	sideOffset,
	className: cn("z-50 overflow-hidden rounded-md bg-primary px-2 py-1.5 text-xs text-primary-foreground", className),
	...props
}) }));
TooltipContent.displayName = Content2.displayName;
var taskSeq = 1;
var eventSeq = 1;
function nextTaskId() {
	const id = `t-${taskSeq.toString().padStart(4, "0")}`;
	taskSeq += 1;
	return id;
}
function nextEventId() {
	const id = `e-${eventSeq.toString().padStart(4, "0")}`;
	eventSeq += 1;
	return id;
}
function pushSample(history, value, max = 24) {
	const next = history.slice(-max + 1);
	next.push(value);
	return next;
}
function jitter(value, spread, lo, hi) {
	const delta = (value * 13 + spread * 7) % (spread * 2 + 1) - spread;
	return Math.max(lo, Math.min(hi, Math.round(value + delta * .15)));
}
function bootEvents() {
	return [
		{
			id: nextEventId(),
			at: 0,
			nodeId: null,
			layer: "openvolo",
			kind: "info",
			message: "OpenVolo local bridge online. Lab PoC — no physical devices attached."
		},
		{
			id: nextEventId(),
			at: 0,
			nodeId: null,
			layer: "openvolo",
			kind: "info",
			message: "Policy loaded: prefer Shizuku, reserve Magisk/Zygisk."
		},
		{
			id: nextEventId(),
			at: 0,
			nodeId: "ov-a7f3",
			layer: "shizuku",
			kind: "ok",
			message: "Pixel 8 Pro Shizuku binder bound (uid 2000, 13.5.4)."
		},
		{
			id: nextEventId(),
			at: 0,
			nodeId: "ov-d44a",
			layer: "zygisk",
			kind: "ok",
			message: "Nothing Phone (2) Zygisk observer ready."
		}
	];
}
function initialState() {
	taskSeq = 1;
	eventSeq = 1;
	return {
		clock: 0,
		nodes: createFleet(),
		tasks: [],
		events: bootEvents(),
		selectedNodeId: "ov-a7f3",
		lastRoute: null,
		pairingNodeId: null,
		pairingCode: null,
		pairingLeft: 0
	};
}
function emit(events, clock, partial) {
	return [{
		id: nextEventId(),
		at: clock,
		...partial
	}, ...events].slice(0, 200);
}
var useLab = create((set, get) => ({
	...initialState(),
	selectNode: (id) => set({ selectedNodeId: id }),
	dispatch: (playbookId, nodeId) => {
		const state = get();
		const playbook = playbookById(playbookId);
		const node = state.nodes.find((n) => n.id === nodeId);
		if (!playbook || !node) return {
			playbookId,
			nodeId,
			layer: "openvolo",
			allowed: false,
			reason: "Unknown playbook or node.",
			path: ["openvolo"]
		};
		const decision = routeTask(playbook, node);
		const taskId = nextTaskId();
		const trace = [{
			at: state.clock,
			layer: "openvolo",
			message: `Accept ${taskId} · ${playbook.name}`
		}, {
			at: state.clock,
			layer: "openvolo",
			message: `Classify ${playbook.category} → ${decision.layer}`
		}];
		if (!decision.allowed) {
			trace.push({
				at: state.clock,
				layer: decision.layer,
				message: `Deny · ${decision.reason}`
			});
			set({
				lastRoute: decision,
				selectedNodeId: nodeId,
				tasks: [{
					id: taskId,
					playbookId,
					nodeId,
					layer: decision.layer,
					status: "denied",
					createdAt: state.clock,
					completedAt: state.clock,
					denyReason: decision.reason,
					trace,
					result: null
				}, ...state.tasks].slice(0, 80),
				events: emit(state.events, state.clock, {
					nodeId,
					layer: decision.layer,
					kind: "deny",
					message: `${playbook.name} denied on ${node.name} — ${decision.reason}`
				})
			});
			return decision;
		}
		set({
			lastRoute: decision,
			selectedNodeId: nodeId,
			tasks: [{
				id: taskId,
				playbookId,
				nodeId,
				layer: decision.layer,
				status: "queued",
				createdAt: state.clock,
				completedAt: null,
				denyReason: null,
				trace,
				result: null
			}, ...state.tasks].slice(0, 80),
			events: emit(state.events, state.clock, {
				nodeId,
				layer: "openvolo",
				kind: "info",
				message: `Queued ${playbook.name} on ${node.name} via ${decision.layer}`
			}),
			nodes: state.nodes.map((n) => n.id === nodeId && n.status !== "offline" ? {
				...n,
				status: "busy"
			} : n)
		});
		return decision;
	},
	startShizukuPairing: (nodeId) => {
		const state = get();
		const node = state.nodes.find((n) => n.id === nodeId);
		if (!node || node.status === "offline") return;
		if (node.privilege.shizuku === "bound") return;
		const code = String(1e5 + hashNode(nodeId) % 9e5);
		set({
			pairingNodeId: nodeId,
			pairingCode: code,
			pairingLeft: 4,
			nodes: state.nodes.map((n) => n.id === nodeId ? {
				...n,
				privilege: {
					...n.privilege,
					shizuku: "adb-pending"
				}
			} : n),
			events: emit(state.events, state.clock, {
				nodeId,
				layer: "shizuku",
				kind: "info",
				message: `ADB pairing started on ${node.name}. Code ${code}.`
			})
		});
	},
	unbindShizuku: (nodeId) => {
		const state = get();
		const node = state.nodes.find((n) => n.id === nodeId);
		if (!node) return;
		set({
			pairingNodeId: state.pairingNodeId === nodeId ? null : state.pairingNodeId,
			pairingCode: state.pairingNodeId === nodeId ? null : state.pairingCode,
			nodes: state.nodes.map((n) => n.id === nodeId ? {
				...n,
				privilege: {
					...n.privilege,
					shizuku: "unbound"
				},
				shizukuUid: null,
				shizukuVersion: null,
				phoneclaw: {
					telephony: false,
					notifications: false,
					accessibility: false
				}
			} : n),
			events: emit(state.events, state.clock, {
				nodeId,
				layer: "shizuku",
				kind: "warn",
				message: `Shizuku unbound on ${node.name}. PhoneCLAW modules dropped.`
			})
		});
	},
	grantMagisk: (nodeId) => {
		const state = get();
		const node = state.nodes.find((n) => n.id === nodeId);
		if (!node || node.privilege.magisk === "absent") return;
		set({
			nodes: state.nodes.map((n) => n.id === nodeId ? {
				...n,
				privilege: {
					...n.privilege,
					magiskSu: true
				}
			} : n),
			events: emit(state.events, state.clock, {
				nodeId,
				layer: "magisk",
				kind: "ok",
				message: `MagiskSU granted to OpenVolo on ${node.name}.`
			})
		});
	},
	revokeMagisk: (nodeId) => {
		const state = get();
		const node = state.nodes.find((n) => n.id === nodeId);
		if (!node) return;
		set({
			nodes: state.nodes.map((n) => n.id === nodeId ? {
				...n,
				privilege: {
					...n.privilege,
					magiskSu: false,
					magisk: n.privilege.magisk === "zygisk-active" ? "present" : n.privilege.magisk
				}
			} : n),
			events: emit(state.events, state.clock, {
				nodeId,
				layer: "magisk",
				kind: "warn",
				message: `MagiskSU revoked on ${node.name}. Zygisk observers detached.`
			})
		});
	},
	setZygisk: (nodeId, active) => {
		const state = get();
		const node = state.nodes.find((n) => n.id === nodeId);
		if (!node || node.privilege.magisk === "absent") return;
		if (active && !node.privilege.magiskSu) return;
		set({
			nodes: state.nodes.map((n) => n.id === nodeId ? {
				...n,
				privilege: {
					...n.privilege,
					magisk: active ? "zygisk-active" : "present"
				}
			} : n),
			events: emit(state.events, state.clock, {
				nodeId,
				layer: "zygisk",
				kind: active ? "ok" : "warn",
				message: active ? `Zygisk activated on ${node.name}. Observer path armed.` : `Zygisk deactivated on ${node.name}.`
			})
		});
	},
	setPhoneclaw: (nodeId, module, enabled) => {
		const state = get();
		const node = state.nodes.find((n) => n.id === nodeId);
		if (!node) return;
		if (enabled && node.privilege.shizuku !== "bound") return;
		set({
			nodes: state.nodes.map((n) => n.id === nodeId ? {
				...n,
				phoneclaw: {
					...n.phoneclaw,
					[module]: enabled
				}
			} : n),
			events: emit(state.events, state.clock, {
				nodeId,
				layer: "shizuku",
				kind: enabled ? "ok" : "info",
				message: `PhoneCLAW ${module} ${enabled ? "enabled" : "disabled"} on ${node.name}.`
			})
		});
	},
	tick: () => {
		const state = get();
		const clock = state.clock + 1;
		let events = state.events;
		let pairingNodeId = state.pairingNodeId;
		let pairingCode = state.pairingCode;
		let pairingLeft = state.pairingLeft;
		let nodes = state.nodes.map((node) => {
			if (node.status === "offline") return node;
			const cpu = jitter(node.telemetry.cpu, 8, 2, 78);
			const intents = jitter(node.telemetry.intentsPerMin, 6, 0, 64);
			const battery = clock % 18 === 0 ? Math.max(4, node.telemetry.battery - (node.status === "busy" ? 1 : 0)) : node.telemetry.battery;
			return {
				...node,
				telemetry: {
					...node.telemetry,
					cpu,
					intentsPerMin: intents,
					battery,
					mem: Math.max(1.4, Math.min(node.telemetry.memTotal - .4, node.telemetry.mem + (cpu - 20) * .01)),
					cpuHistory: pushSample(node.telemetry.cpuHistory, cpu),
					intentHistory: pushSample(node.telemetry.intentHistory, intents)
				}
			};
		});
		if (pairingNodeId && pairingLeft > 0) {
			pairingLeft -= 1;
			if (pairingLeft === 0) {
				const id = pairingNodeId;
				nodes = nodes.map((n) => n.id === id ? {
					...n,
					privilege: {
						...n.privilege,
						shizuku: "bound"
					},
					shizukuUid: 2e3,
					shizukuVersion: "13.6.0",
					status: n.status === "idle" ? "online" : n.status
				} : n);
				const bound = nodes.find((n) => n.id === id);
				events = emit(events, clock, {
					nodeId: id,
					layer: "shizuku",
					kind: "ok",
					message: `Shizuku bound on ${bound?.name ?? id} (uid 2000).`
				});
				pairingNodeId = null;
				pairingCode = null;
			}
		}
		const tasks = state.tasks.map((task) => {
			if (task.status === "ok" || task.status === "denied" || task.status === "failed") return task;
			const playbook = playbookById(task.playbookId);
			const node = nodes.find((n) => n.id === task.nodeId);
			const age = clock - task.createdAt;
			if (task.status === "queued" && age >= 1) return {
				...task,
				status: "routing",
				trace: [...task.trace, {
					at: clock,
					layer: "openvolo",
					message: playbook ? `Policy · ${playbook.rationale}` : "Policy · unknown playbook"
				}]
			};
			if (task.status === "routing" && age >= 2) return {
				...task,
				status: "executing",
				trace: [...task.trace, {
					at: clock,
					layer: task.layer,
					message: `${layerExecLine(task.layer, playbook?.name ?? "task")}`
				}]
			};
			if (task.status === "executing" && age >= 4) {
				const result = synthesizeResult(task.layer, playbook?.id ?? "", node);
				events = emit(events, clock, {
					nodeId: task.nodeId,
					layer: task.layer,
					kind: "ok",
					message: `${playbook?.name ?? "Task"} completed on ${node?.name ?? task.nodeId}`
				});
				return {
					...task,
					status: "ok",
					completedAt: clock,
					result,
					trace: [...task.trace, {
						at: clock,
						layer: "openvolo",
						message: `Ack ${clock - task.createdAt}s · ${result}`
					}]
				};
			}
			return task;
		});
		nodes = nodes.map((n) => {
			const busy = tasks.some((t) => t.nodeId === n.id && (t.status === "queued" || t.status === "routing" || t.status === "executing"));
			if (n.status === "offline") return n;
			if (busy) return {
				...n,
				status: "busy"
			};
			if (n.privilege.shizuku === "bound") return {
				...n,
				status: "online"
			};
			return {
				...n,
				status: "idle"
			};
		});
		set({
			clock,
			nodes,
			tasks,
			events,
			pairingNodeId,
			pairingCode,
			pairingLeft
		});
	},
	resetLab: () => set(initialState())
}));
function hashNode(id) {
	let h = 0;
	for (let i = 0; i < id.length; i += 1) h = h * 31 + id.charCodeAt(i) | 0;
	return Math.abs(h);
}
function layerExecLine(layer, name) {
	switch (layer) {
		case "shizuku": return `Shizuku binder transact · ${name}`;
		case "magisk": return `MagiskSU exec · ${name}`;
		case "zygisk": return `Zygisk observer attach · ${name} (no payload)`;
		default: return `OpenVolo bridge · ${name}`;
	}
}
function synthesizeResult(layer, playbookId, node) {
	if (!node) return "no node";
	switch (playbookId) {
		case "pb-thermal": return `thermal=ok cpu=${node.telemetry.cpu}% bat=${node.telemetry.battery}%`;
		case "pb-intent": return "ActivityManager result=0";
		case "pb-packages": return `packages=${128 + hashNode(node.id) % 90} (truncated)`;
		case "pb-notify": return "NotificationListener bound · 0 posts buffered";
		case "pb-a11y": return "windowTree nodes=42 depth=6";
		case "pb-radio": return "SIM=ready signal=-91dBm call=IDLE";
		case "pb-dial": return "ACTION_DIAL delivered";
		case "pb-overlay": return "overlay mounted /lab/ovl (ro)";
		case "pb-selinux": return "avc=3 denials (lab stub)";
		case "pb-daemon": return "helper pid=lab-4421 heartbeat=ok";
		case "pb-zygote": return "observer registered · forks=0 injected=0";
		case "pb-socket": return "connect() counter=0 bytes_copied=0";
		default: return `${layer} ack`;
	}
}
var NAV = [
	{
		to: "/",
		label: "Command"
	},
	{
		to: "/architecture",
		label: "Architecture"
	},
	{
		to: "/phoneclaw",
		label: "PhoneCLAW"
	},
	{
		to: "/autopilot",
		label: "Autopilot"
	},
	{
		to: "/logs",
		label: "Journal"
	}
];
function SimulationLoop() {
	const tick = useLab((s) => s.tick);
	(0, import_react.useEffect)(() => {
		const id = window.setInterval(() => tick(), 1e3);
		return () => window.clearInterval(id);
	}, [tick]);
	return null;
}
function Wordmark() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/",
		className: "flex items-baseline gap-2 no-underline",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-medium tracking-tight text-foreground",
			children: "OpenVolo"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "hidden font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase sm:inline",
			children: "PhoneCLAW"
		})]
	});
}
function NavLinks({ onNavigate }) {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: NAV.map((item) => {
		const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: item.to,
			onClick: onNavigate,
			className: cn("rounded-md px-3 py-2 text-sm transition-colors duration-150", active ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"),
			children: item.label
		}, item.to);
	}) });
}
function AppShell({ children }) {
	const clock = useLab((s) => s.clock);
	const resetLab = useLab((s) => s.resetLab);
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TooltipProvider, {
		delayDuration: 200,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SimulationLoop, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-h-dvh flex-col bg-background text-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-40 border-b border-border bg-background/95",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex h-14 max-w-[1400px] items-center gap-3 px-4 sm:px-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
							open,
							onOpenChange: setOpen,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTrigger, {
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "icon-sm",
									className: "lg:hidden",
									"aria-label": "Open menu",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
								side: "left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, { children: "OpenVolo" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
									className: "flex flex-col gap-1 px-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavLinks, { onNavigate: () => setOpen(false) })
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							className: "ml-4 hidden items-center gap-1 lg:flex",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavLinks, {})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "ml-auto flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden font-mono text-[11px] text-subtle tabular-nums sm:inline",
									children: formatClock(clock)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-full border border-border px-2 py-1 font-mono text-[10px] tracking-wide text-muted-foreground uppercase",
									children: "Lab PoC"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "icon-sm",
									"aria-label": "Reset lab",
									onClick: resetLab,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {})
								})
							]
						})
					]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto w-full max-w-[1400px] flex-1 px-4 py-5 sm:px-6 sm:py-6",
				children
			})]
		})]
	});
}
var styles_default = "/assets/styles-CqyrN-OP.css";
var APP_NAME = "OpenVolo";
var Route$6 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: APP_NAME },
			{
				name: "description",
				content: "OpenVolo lab console for PhoneCLAW agent nodes — Shizuku and Magisk execution layers."
			},
			{
				name: "theme-color",
				content: "#09090b"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&display=swap"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		className: "dark antialiased",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var $$splitComponentImporter$5 = () => import("./routes-CUbya4RL.mjs");
var Route$5 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("./architecture-1XsgSpWJ.mjs");
var Route$4 = createFileRoute("/architecture")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("./autopilot-Bq1ct4I5.mjs");
var Route$3 = createFileRoute("/autopilot")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./logs-DGreiZG-.mjs");
var Route$2 = createFileRoute("/logs")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./phoneclaw-C2hZGVSB.mjs");
var Route$1 = createFileRoute("/phoneclaw")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("./nodes._nodeId-Beyz6i0R.mjs");
var Route = createFileRoute("/nodes/$nodeId")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var rootRouteChildren = {
	IndexRoute: Route$5.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$6
	}),
	ArchitectureRoute: Route$4.update({
		id: "/architecture",
		path: "/architecture",
		getParentRoute: () => Route$6
	}),
	AutopilotRoute: Route$3.update({
		id: "/autopilot",
		path: "/autopilot",
		getParentRoute: () => Route$6
	}),
	LogsRoute: Route$2.update({
		id: "/logs",
		path: "/logs",
		getParentRoute: () => Route$6
	}),
	PhoneclawRoute: Route$1.update({
		id: "/phoneclaw",
		path: "/phoneclaw",
		getParentRoute: () => Route$6
	}),
	NodesNodeIdRoute: Route.update({
		id: "/nodes/$nodeId",
		path: "/nodes/$nodeId",
		getParentRoute: () => Route$6
	})
};
var routeTree = Route$6._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { PLAYBOOKS as a, formatClock as c, routeTask as d, Button as i, layerLabel as l, Route as n, POLICY_RULES as o, useLab as r, cn as s, router_exports as t, playbookById as u };
