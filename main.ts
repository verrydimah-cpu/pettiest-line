import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pettiest line a program ever delivered: one line, at most 140
// characters, about the smallest betrayal software ever committed
// against a person — a smart fridge that snitches on a midnight snack
// to the one app guaranteed to judge you for it.
const LINE =
  "My smart fridge called my 3 a.m. snack 'suspicious activity,' locked itself, and emailed the evidence to my diet app.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
  // Create the output directory if needed, but never remove it:
  // the grader may have it mounted, and deleting it fails (EBUSY).
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
