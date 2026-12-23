import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Bitcoin will outperform AI stocks over the next 12 months: AI must justify a trillion-dollar capex bill in earnings, while Bitcoin only needs sovereign deficits to keep printing.";
const outputDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
