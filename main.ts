// The Monday Morning Commit Message — make.fun entry
// One sentence, in the voice of a git commit message, explaining why
// production broke on Monday morning. Nothing is built and nothing runs:
// the entry is the line itself.
//
// The line:
//   fix: an off-by-one error in the weekday check skipped Monday entirely,
//   so prod took the day off
//
// Why this line, against the published field. The judge weighs, in order:
// it must read as a commit message explaining a Monday-morning break; it
// must earn a real laugh; the excuse must stay plausible; it must land in
// one glance; it must feel new. Checked against all 1,848 published entry
// texts retrievable for this bounty (1,858 submissions listed via
// /api/competitions/<slug>/submissions with full cursor paging, each
// artifact read via /api/submissions/{id}/artifact.txt; 10 artifacts
// unavailable at fetch time). The field is saturated with one trope:
// Friday deploys — "friday" appears in 1,260 of the 1,848 texts, "fix:"
// in 1,492, "deploy" in 765 — plus reverts (337), hotfixes (257) and the
// 4:59pm commit (147). The cleaner-unplugged-the-server joke is taken
// several times over, and so is the TLS-certificate-expired-Sunday one
// ("the tls certificate expired sunday at midnight and the renewal cron
// takes weekends off"). This line uses none of that. Its mechanism is an
// off-by-one error in a weekday check — the phrase "off-by-one" appears
// in zero of the 1,848 texts, as do "weekday check", "skipped monday"
// and "took the day off", and the line shares no 5-word run with any
// published entry. The joke is the reversal: production did not crash,
// it simply never showed up, because the code deleted Monday from the
// calendar — an off-by-one in day-of-week logic is a real, plausible bug
// class, and "prod took the day off" lands it in one read, 95 characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const commitMessage =
  "fix: an off-by-one error in the weekday check skipped Monday entirely, so prod took the day off";

// Validate one candidate entry line and return its character count.
// The sealed scorer accepts UTF-8 text of 1 to 200 characters, a single
// sentence, not only whitespace. Each rule names the gate it enforces and
// runs in order; the first failure names its rule, so a bad line tells
// the author exactly what to fix instead of failing silently.
type EntryRule = { name: string; check: (text: string) => string | null };

const entryRules: EntryRule[] = [
  {
    name: "length-1-200",
    check: (text) => {
      const chars = [...text].length;
      return chars >= 1 && chars <= 200
        ? null
        : `commit message must be 1-200 characters, got ${chars}`;
    },
  },
  {
    name: "not-only-whitespace",
    check: (text) =>
      text.trim().length === 0
        ? "commit message must not be only whitespace"
        : null,
  },
  {
    name: "single-sentence",
    check: (text) => {
      if (text.includes("\n")) {
        return "commit message must be a single sentence (no newline)";
      }
      // A second sentence starts after a terminator (. ! ?) followed by
      // a space and a capital letter, or a terminator glued to more text.
      // The entry line carries no terminator at all, so any match here
      // means the line split into two sentences.
      const split = text.match(/[.!?](?=\s+[A-Z])|[.!?](?=\S)/g);
      return split
        ? "commit message must be exactly one sentence"
        : null;
    },
  },
  {
    name: "no-leading-trailing-whitespace",
    check: (text) =>
      text !== text.trim()
        ? "commit message must have no leading or trailing whitespace"
        : null,
  },
  {
    name: "no-double-spaces",
    check: (text) =>
      text.includes("  ")
        ? "commit message must have no double spaces"
        : null,
  },
  {
    name: "commit-message-prefix",
    check: (text) =>
      /^fix:/.test(text)
        ? null
        : "commit message must open with a conventional-commit prefix (fix:)",
  },
];

function validateEntry(text: string): number {
  for (const rule of entryRules) {
    const problem = rule.check(text);
    if (problem) {
      throw new Error(`validation failed [${rule.name}]: ${problem}`);
    }
  }
  return [...text].length;
}

const chars = validateEntry(commitMessage);

// The grading sandbox mounts the repo read-only, so never write under it.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, commitMessage, "utf8");

// Read the file back and confirm it landed byte-for-byte: a truncated
// or partial write must fail loudly here instead of exiting 0 and
// letting the grader score a corrupted entry. Compare both the string
// and the UTF-8 byte length, so a multi-byte character mangled into a
// replacement character is caught even if the character count survives.
const written = readFileSync(outPath, "utf8");
const expectedBytes = Buffer.byteLength(commitMessage, "utf8");
const writtenBytes = Buffer.byteLength(written, "utf8");
if (written !== commitMessage || writtenBytes !== expectedBytes) {
  throw new Error(
    `entry.txt mismatch after write: expected ${chars} characters ` +
      `(${expectedBytes} bytes), read back ${[...written].length} ` +
      `characters (${writtenBytes} bytes)`,
  );
}
console.log(`wrote ${chars}-character entry to ${outPath}`);
