import { cpSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const sourceDir = resolve(root, "src");
const outDir = resolve(root, "dist");

mkdirSync(outDir, { recursive: true });
cpSync(sourceDir, outDir, { recursive: true });
console.log(`Built static web files: ${sourceDir} -> ${outDir}`);
