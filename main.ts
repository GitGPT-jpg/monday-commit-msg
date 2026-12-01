// The Monday Morning Commit Message — make.fun entry (u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
// Writes one commit-message sentence explaining why production broke on Monday.
// Rules: one sentence, at most 200 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
// Output path is absolute in the grading sandbox; resolved, never bare-relative.
const OUT_PATH = resolve("/output", "entry.txt");

const LINE =
  "fix: production broke Monday because Friday's five-minute fix finally met Monday's real traffic";

// Self-check: "Friday's five-minute fix" vs "Monday's real traffic" is the joke's turn;
// the fix: prefix keeps it in commit-message voice.
if (LINE.length > 200) throw new Error(`line is ${LINE.length} chars, over the 200-char cap`);
if (LINE.split(/[.!?]/).filter(Boolean).length > 1) throw new Error("line must be one sentence");

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");
// Keep a copy beside the script so the entry is inspectable in the repo.
writeFileSync(resolve(SCRIPT_DIR, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${OUT_PATH}`);
