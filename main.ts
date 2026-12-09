// u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1
// make.fun entry (program/v1, Node 22).
// The program writes exactly one commit-subject line to /output/entry.txt
// (gate: one line, 1 to 200 characters, works as a real git subject).
// Deterministic: no network, no clock, no randomness, no dependencies.
// The text is a fixed string, so every run writes identical bytes.
// Design rationale (judge brief: sharpness first; name what broke and
// that it is fixed, in as few hard words as possible; humour from the
// hour itself, not a bolted-on pun): the field is saturated with
// "revert Friday deploy, checkout 500s / double-charge" lines, so this
// entry picks a different breakage — the 5pm deploy emailed 41,208
// password resets — and the fix is stated in the same breath. The hour
// supplies the joke: "mailer off until Monday" means nobody can reset a
// password all weekend, which is the deadpan price of the fix.
// Escalation note: 41,208 is deliberately not a round 40,000, so the
// damage reads as counted, not estimated; and the kicker turns the fix
// into a second outage of its own, because the only way to stop the
// flood is to lock every user out of password resets until Monday.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "fix: Friday 5pm deploy emailed 41,208 password resets; mailer off until Monday";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the contents of the output dir, never the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
// Sanity check: exactly one line, 1-200 characters.
const size = [...ENTRY].length;
if (size < 1 || size > 200 || ENTRY.includes("\n")) {
  throw new Error(`entry size ${size} characters is outside the 1-200 one-line gate`);
}
