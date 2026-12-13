import { writeFileSync } from "node:fs";
import { generateTest } from "./agent.js";
import { runSpec } from "./run-spec.js";

// Each story describes behaviour that the BUG=1 build breaks.
const scenarios = [
  { name: "empty-task", story: "Submitting an empty task shows an error and adds nothing to the list." },
  { name: "open-count", story: "After I tick a task, the open counter goes down by one." },
];

const results = [];
for (const { name, story } of scenarios) {
  const { file } = await generateTest(story, name);
  const stable = runSpec(file, { repeat: 5 }).passed;
  const catchesBug = !runSpec(file, { bug: true }).passed;
  results.push({ name, stable, catchesBug, ok: stable && catchesBug });
}

console.table(results);
writeFileSync("evals-report.json", JSON.stringify(results, null, 2));
process.exitCode = results.every((r) => r.ok) ? 0 : 1;
