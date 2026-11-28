// Hands Shelfmark to the grader. Node 22, standard library only.
// Copies app/ and screenshots/ and writes dossier.json with the kit's buildDossier.
// MAKEFUN_OUTPUT_DIR stands in for /output locally. The copy is file bytes only,
// so a second run writes the same dossier.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const root = dirname(fileURLToPath(import.meta.url));
const output = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(output, { recursive: true });
cpSync(join(root, "app"), join(output, "app"), { recursive: true });
mkdirSync(join(output, "screenshots"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), join(output, "screenshots"), { recursive: true });
}

writeFileSync(
  join(output, "dossier.json"),
  buildDossier(output, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
