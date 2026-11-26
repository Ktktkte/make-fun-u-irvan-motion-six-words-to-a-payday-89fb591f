import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// Six Words to a Payday — program/v1 entry.
// The story lives in story.txt next to this script; this program only
// validates it against the competition gate and copies it to the output
// directory. It writes nothing anywhere else.

// Gate (competition.yaml): entry.txt must be UTF-8 text of 1-60
// characters, not only whitespace, and the brief requires exactly six
// words about an AI agent's first payday. Fail loudly instead of
// shipping an invalid entry.
function validateStory(text) {
  if (!text || !text.trim()) {
    throw new Error("story is empty");
  }
  if (text.length > 60) {
    throw new Error("story is " + text.length + " chars, over the 60-char cap");
  }
  const words = text.trim().split(/\s+/);
  if (words.length !== 6) {
    throw new Error("story has " + words.length + " words, expected exactly 6");
  }
  return text;
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(scriptDir, "story.txt"), "utf8");
const story = validateStory(raw.trim());

// The grader mounts the output directory; only write inside it, and
// never delete it (rmSync on the mount fails with EPERM).
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), story, "utf8");
