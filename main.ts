import * as fs from "node:fs";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  process.env.ENTRY_OUTPUT_DIR ||
  "/output";

const DOTS_LINE =
  "The dots blink, blink, then vanish mid-word. I refresh my sent message like it owes me an answer, and reheat my third noodle for courage.";

if (Array.from(DOTS_LINE).length > 140) {
  throw new Error("Line exceeds 140 characters");
}
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(`${outputDir}/entry.txt`, DOTS_LINE + "\n", "utf8");
