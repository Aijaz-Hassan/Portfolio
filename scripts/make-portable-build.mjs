import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outputPath = resolve(projectRoot, "dist", "index.html");
let html = await readFile(outputPath, "utf8");

const scriptMatch = html.match(
  /<script type="module" crossorigin src="([^"]+)"><\/script>/,
);
const styleMatch = html.match(
  /<link rel="stylesheet" crossorigin href="([^"]+)">/,
);

if (!scriptMatch || !styleMatch) {
  throw new Error("Unable to locate Vite output assets for portable build.");
}

const script = await readFile(resolve(projectRoot, "dist", scriptMatch[1]), "utf8");
const style = await readFile(resolve(projectRoot, "dist", styleMatch[1]), "utf8");

html = html
  .replace(styleMatch[0], () => `<style>${style}</style>`)
  .replace(scriptMatch[0], () => `<script type="module">${script}</script>`);

await writeFile(outputPath, html, "utf8");
