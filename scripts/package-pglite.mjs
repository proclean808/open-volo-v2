#!/usr/bin/env node
// Nitro bundles PGlite's JavaScript, but its relative WASM/data reads also need
// these package assets beside the emitted module in the Vercel function.
import { access, copyFile, stat } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const target = join(root, ".vercel/output/functions/__server.func/_libs");
const bundledModule = join(target, "electric-sql__pglite.mjs");
const require = createRequire(import.meta.url);
const source = dirname(require.resolve("@electric-sql/pglite"));
const assets = ["pglite.data", "pglite.wasm", "initdb.wasm"];

try {
  await access(bundledModule);
  for (const asset of assets) await access(join(source, asset));
  for (const asset of assets) {
    await copyFile(join(source, asset), join(target, asset));
    const { size } = await stat(join(target, asset));
    console.log(`[package-pglite] copied ${asset} (${size} bytes)`);
  }
} catch (error) {
  console.error(
    `[package-pglite] could not package PGlite assets beside ${bundledModule}. ` +
      "Run the Vercel/Nitro build first; verify the emitted module and installed PGlite dist assets.",
  );
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
