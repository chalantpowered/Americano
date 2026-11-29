import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Svg, Page } from "./Graph.js";

const Docs = fileURLToPath(new URL("../../Docs/", import.meta.url));

mkdirSync(Docs, { recursive: true });
writeFileSync(`${Docs}Progress.svg`, Svg());
writeFileSync(`${Docs}Progress.html`, Page());
console.log(`${Docs}Progress.svg`);
console.log(`${Docs}Progress.html`);
