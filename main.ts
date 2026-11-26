// One line, one chill — nothing more, nothing less.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const settings = {
  limit: 200,
  botDir: process.env.MAKEFUN_BOT_DIR ?? "/bot",
  outDir: process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
};

const entryPaths = {
  in: join(settings.botDir, "entry.txt"),
  out: join(settings.outDir, "entry.txt"),
};

// Drop a single trailing line break; a second one would be part of the entry.
const trimOneNewline = (contents: string): string =>
  contents.endsWith("\n") ? contents.slice(0, contents.length - 1) : contents;

const loadEntry = (): string => {
  mkdirSync(settings.outDir, { recursive: true });
  copyFileSync(entryPaths.in, entryPaths.out);
  return trimOneNewline(readFileSync(entryPaths.out, "utf8"));
};

const problemWith = (text: string): string | null => {
  if (text.length === 0) return "Error: entry.txt is empty.";
  if (text.length > settings.limit) {
    return `Error: entry is ${text.length} characters, over the ${settings.limit} character limit.`;
  }
  return null;
};

const line = loadEntry();
const problem = problemWith(line);
if (problem !== null) {
  console.error(problem);
  process.exit(1);
}

console.log(`Character count: ${line.length}`);
console.log(line);
