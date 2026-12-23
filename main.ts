import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "AI stocks beat Bitcoin over the next 12 months: capex is converting to cash flow; Bitcoin is still a liquidity trade. Cash compounds; liquidity ebbs.";
const outputDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
