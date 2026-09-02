import type { FileTree } from "@/lib/autopilot/types";

const SKIP_DIRS = new Set([
  "node_modules",
  ".git",
  "dist",
  "build",
  ".next",
  "coverage",
  "__pycache__",
  ".vercel",
  ".nitro",
  "vendor",
  ".grok",
  "screenshots",
  "artifacts",
]);

const SKIP_EXT = new Set([
  "png",
  "jpg",
  "jpeg",
  "gif",
  "webp",
  "mp4",
  "woff",
  "woff2",
  "ico",
  "pdf",
  "zip",
  "gz",
  "wasm",
  "map",
  "lock",
]);

const MAX_FILE = 200_000;
const MAX_FILES = 120;

function extOf(path: string): string {
  const base = path.split("/").pop() ?? "";
  const i = base.lastIndexOf(".");
  return i >= 0 ? base.slice(i + 1).toLowerCase() : "";
}

export function shouldSkip(path: string): boolean {
  const parts = path.replace(/\\/g, "/").split("/").filter(Boolean);
  if (parts.some((p) => SKIP_DIRS.has(p))) return true;
  if (SKIP_EXT.has(extOf(path))) return true;
  return false;
}

export function stripSingleRoot(tree: FileTree): FileTree {
  const keys = Object.keys(tree);
  if (keys.length === 0) return tree;
  const root = keys[0].split("/")[0];
  if (!keys.every((k) => k === root || k.startsWith(`${root}/`))) return tree;
  const next: FileTree = {};
  for (const [k, v] of Object.entries(tree)) {
    const stripped = k === root ? "" : k.slice(root.length + 1);
    if (stripped) next[stripped] = v;
  }
  return Object.keys(next).length ? next : tree;
}

async function addBlob(tree: FileTree, path: string, blob: Blob) {
  if (shouldSkip(path)) return;
  if (Object.keys(tree).length >= MAX_FILES) return;
  if (blob.size > MAX_FILE) return;
  const buf = new Uint8Array(await blob.arrayBuffer());
  if (buf.slice(0, 800).includes(0)) return;
  tree[path.replace(/\\/g, "/")] = new TextDecoder("utf-8", { fatal: false }).decode(buf);
}

export async function treeFromFileList(list: FileList | File[]): Promise<FileTree> {
  const tree: FileTree = {};
  const files = [...list];
  const hasRelative = files.some((f) => Boolean((f as File & { webkitRelativePath?: string }).webkitRelativePath));
  for (const file of files) {
    const rel = hasRelative
      ? (file as File & { webkitRelativePath?: string }).webkitRelativePath || file.name
      : file.name;
    await addBlob(tree, rel, file);
  }
  return stripSingleRoot(tree);
}

async function walkEntry(entry: FileSystemEntry, prefix: string, tree: FileTree): Promise<void> {
  const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
  if (shouldSkip(rel)) return;
  if (entry.isFile) {
    const file = await new Promise<File>((resolve, reject) => {
      (entry as FileSystemFileEntry).file(resolve, reject);
    });
    await addBlob(tree, rel, file);
    return;
  }
  if (!entry.isDirectory) return;
  if (SKIP_DIRS.has(entry.name)) return;
  const reader = (entry as FileSystemDirectoryEntry).createReader();
  const readBatch = () =>
    new Promise<FileSystemEntry[]>((resolve, reject) => reader.readEntries(resolve, reject));
  let batch = await readBatch();
  while (batch.length) {
    for (const child of batch) await walkEntry(child, rel, tree);
    batch = await readBatch();
  }
}

export async function treeFromDataTransfer(dt: DataTransfer): Promise<FileTree> {
  const tree: FileTree = {};
  const items = [...dt.items];
  const entries = items
    .map((item) => item.webkitGetAsEntry?.())
    .filter((e): e is FileSystemEntry => Boolean(e));
  if (entries.length) {
    for (const entry of entries) await walkEntry(entry, "", tree);
    return stripSingleRoot(tree);
  }
  return treeFromFileList(dt.files);
}
