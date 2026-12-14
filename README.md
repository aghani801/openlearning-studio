# OpenLearning Studio

**Evidence-first eLearning engineering, with AI assistance you control.**

[Open the workbench](https://aghani801.github.io/openlearning-studio/) | [AI integrations](docs/INTEGRATIONS.md) | [Security](SECURITY.md) | [OpenLearning Tools ecosystem](https://github.com/aghani801/openlearning-tools)

![Workflow illustration](assets/workflow.svg)

OpenLearning Studio combines a local-first deterministic validation engine, a browser workbench, specialist Agent Skills, Claude Code plugin configuration and human-coordinated workflows. Early release, not a production-certified or autonomous authoring system. No affiliation with Articulate or AI providers.

## Working checks

| Operation | What it checks |
| --- | --- |
| alignment | Objective, lesson and assessment coverage |
| localization | Missing translations and supported placeholder multiplicity |
| branching | Broken edges, unreachable nodes and paths to completion |
| offline | Inventory sizes, remote dependencies and ideal download times |
| microlearning | User-selected duration, focus and practice heuristics |
| context-budget | UTF-8 byte budget, required evidence retention, exact optional deduplication and possible credential warning |
| usage-cost | Cost arithmetic from user-provided token counts and rates |
| release | Reported gate evidence and explicit human approval |

## Start

Use the browser workbench with fictional samples or clone the repository and use Node 22+:

```sh
npm test
npm run check
node cli.mjs alignment < examples/alignment.json
npm run api
```

The example alignment report intentionally flags a missing assessment. No third-party npm runtime dependencies. The browser does not call a model or upload input. The API is local only.

## AI package

16 specialized portable skills, 17 agent definitions including a workflow coordinator, 5 commands and a Claude plugin manifest. See [integration instructions](docs/INTEGRATIONS.md). Native execution has not been independently verified. Workflows are human-coordinated and do not autonomously invoke agents. Storyline/Rise support means design specifications and review, not native file generation. No model-specific tokenizer, live pricing feed or measured model cost savings is claimed.

## Design principles

Preserve evidence, make findings reproducible, use least privilege, keep private content local and separate machine checks from human judgment. Use fictional examples. No proprietary client material or copied third-party skill collections. MIT license. Contributions and reproducible issue reports welcome.

## Experimental MCP and context benchmark

[Local MCP adapter](docs/MCP.md) exposes the eight read-only checks over legacy stdio. Run `npm run mcp` or inspect the optional config in `integrations/`. Run `npm run benchmark` for a reproducible synthetic context selection experiment. [Benchmark scope](docs/BENCHMARKS.md). Neither native host compatibility nor real token savings is certified.
