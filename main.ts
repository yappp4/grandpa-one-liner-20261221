// SPDX-License-Identifier: MIT
// Grandpa's Funniest One-Liner — one grandpa text, written to entry.txt.
import { existsSync, mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));

const LINE =
  "SON, I PUT MY HEARING AIDS IN THE FRIDGE AT 7:02 SO THEY'D STAY FRESH. NOW THE MILK KNOWS ALL 3 OF YOUR SECRETS. -GRANDPA";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return fromEnv;
  if (existsSync("/output")) return "/output";
  return join(repoDir, "output");
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
const target = join(dir, "entry.txt");
writeFileSync(target, LINE + "\n", "utf8");
chmodSync(target, 0o644);
console.log(LINE);
console.log(`${[...LINE].length} characters`);
