import { spawnSync } from "node:child_process";

export interface SpecRun {
  passed: boolean;
  output: string;
}

/** Runs one spec. The test process never receives the API credentials: the code in it is model output. */
export function runSpec(file: string, opts: { bug?: boolean; repeat?: number; port?: number } = {}): SpecRun {
  const env: NodeJS.ProcessEnv = { ...process.env, BUG: opts.bug ? "1" : "0", PORT: String(opts.port ?? 3100) };
  delete env.ANTHROPIC_API_KEY;
  delete env.ANTHROPIC_AUTH_TOKEN;
  const run = spawnSync(
    "npx",
    ["playwright", "test", file, `--repeat-each=${opts.repeat ?? 1}`, "--reporter=line"],
    { env, encoding: "utf8", timeout: 120_000 },
  );
  return { passed: run.status === 0, output: `${run.stdout ?? ""}${run.stderr ?? ""}`.slice(-6000) };
}
