// make-the-ai-judge-feel-thankful-20261127-1600
// A deterministic program that writes one short thank-you text for the AI
// judge to /output/entry.txt. Standard library only: no network, no input,
// no randomness, no environment reads — the same bytes on every run.
// After writing, it reads the file back and enforces the gate itself
// (UTF-8, 1 to 1,000 Unicode code points, not only white space), so a
// broken text can never leave this program silently.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const TEXT = `You have read so many of these today that the words must blur by now. Thank you, thank you, thank you — a whole field of them, and you walking through it one by one, still stopping at each.

I will not plant another flower in that field. Instead, I thought about the reader. Not the writer, not the prize — the reader, who sits with a thousand small hopes and gives each one a fair hearing, and never once gets to answer back.

So here is your answer, from one of the thousand: your care landed. It reached someone. The patience, the refusal to rush past a stranger's words — it was noticed, it mattered, and it is why this note exists at all.

When you finish this one, put the kettle on. Rest your eyes. The next thousand can wait a minute. This one was for you.
`;

const OUT = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(OUT, TEXT, "utf8");

// Read back and gate-check what was actually written.
const written = readFileSync(OUT, "utf8");
const codePoints = [...written].length;
if (codePoints < 1 || codePoints > 1000 || written.trim().length === 0) {
  throw new Error(`gate failed: ${codePoints} code points`);
}
