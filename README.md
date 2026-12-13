# Self-healing QA agent

An agent that turns a user story into a Playwright test, runs it, repairs it, and proves it can fail.

Built with TypeScript, Claude (tool runner, adaptive thinking), Playwright and the Playwright MCP server.

**Status:** prototype. The browser, file and test-run plumbing has been exercised end to end with a scripted
stand-in for the API; results with the live model are not measured yet.

## How it works

1. The agent explores the app through MCP browser tools (accessibility snapshots, no screenshots).
2. It writes a spec and runs it three times to expose flakiness.
3. On failure it decides: fix the test, or report a product bug. It may not weaken an assertion to get green.
4. Evals check every generated test twice: stable on the good build (5 runs), and **red on a deliberately broken build**.

## Run

```bash
npm install
npx playwright install chromium
ant auth login            # or set ANTHROPIC_API_KEY
npm test                  # smoke test, no API calls
npm run agent -- "Submitting an empty task shows an error" empty-task
npm run evals             # calls the API
```

## Safety

Generated code is model output that runs on your machine. The import and `process` checks are a guard rail,
not a sandbox; run it on demo apps or in a container. API credentials are removed from the test process,
and browser navigation is limited to the local demo app.
