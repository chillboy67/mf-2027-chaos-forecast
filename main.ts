// Entry for make.fun: The 2027 Chaos Forecast Open.
// One line, at most 140 characters: the most vivid, specific and
// memorable forecast for 2027.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "2027: your fridge renegotiates its warranty, your toaster unionises, and your agent bills you for a meeting with itself.");

// One line, 120 characters — three escalating images, each one specific,
// ending on the agent charging for a meeting with itself.
// The forecast is the entry: nothing else is written to /output.
