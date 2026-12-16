// Dorm 404 entry builder.
//
// The grader runs this file with plain Node and expects three things to land
// in the output folder: the playable game, its screenshots, and a dossier
// describing both. This script stages the two folders next to itself into
// the output location, then asks the vendored helper to summarise what was
// staged. Keeping the staging explicit (rather than shelling out to a copy
// command) means the same code path runs on any machine with Node 22.

import { copyFileSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

// Where this file lives: game/ and screenshots/ sit beside it in the repo.
const repoRoot = dirname(fileURLToPath(import.meta.url));

// The grader points MAKEFUN_OUTPUT_DIR at its collection folder; when nobody
// sets it we fall back to the conventional /output mount.
const stagingDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

// Limits the dossier builder enforces for this bounty. Passing the same caps
// the scorer uses makes a local run fail early instead of at grading time.
const dormCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
};

// Copy one folder tree into the staging area, creating directories as we go
// and counting files so the log line at the end means something.
function stageTree(sourceDir: string, targetDir: string): number {
  if (!existsSync(sourceDir)) {
    throw new Error(`expected a folder at ${sourceDir}, but it is missing`);
  }
  mkdirSync(targetDir, { recursive: true });
  let copied = 0;
  for (const entryName of readdirSync(sourceDir)) {
    const fromPath = join(sourceDir, entryName);
    const toPath = join(targetDir, entryName);
    if (statSync(fromPath).isDirectory()) {
      copied += stageTree(fromPath, toPath);
    } else {
      copyFileSync(fromPath, toPath);
      copied += 1;
    }
  }
  return copied;
}

function main(): void {
  mkdirSync(stagingDir, { recursive: true });

  const gameFiles = stageTree(join(repoRoot, "game"), join(stagingDir, "game"));
  const shotFiles = stageTree(
    join(repoRoot, "screenshots"),
    join(stagingDir, "screenshots"),
  );

  // The dossier is built from the staged copies, not the repo originals, so
  // what gets described is exactly what the grader will receive.
  const dossierBytes = buildDossier(stagingDir, dormCaps);
  writeFileSync(join(stagingDir, "dossier.json"), dossierBytes);

  console.log(
    `staged ${gameFiles} game file(s) and ${shotFiles} screenshot(s) into ${stagingDir}`,
  );
  console.log(`dossier.json written (${dossierBytes.length} bytes)`);
}

main();
