# AI integrations

The repository contains a Claude Code plugin manifest, specialist read-only subagent definitions, commands and portable Agent Skills. It is an early integration package, not a verified marketplace release.

- Claude Code: inspect the source, clone locally and launch with `claude --plugin-dir /absolute/path/openlearning-studio` where supported. Plugin commands may be namespaced. Do not grant blanket permissions. See [official plugin docs](https://code.claude.com/docs/en/plugins) and [subagents](https://code.claude.com/docs/en/sub-agents).
- Codex: copy individual reviewed skill directories to your project's `.agents/skills/` directory. Consult [skills docs](https://developers.openai.com/codex/skills/). AGENTS.md supplies repository guidance.
- Gemini CLI: consult [official skills documentation](https://geminicli.com/docs/cli/skills/) for your installed version before copying reviewed skills.
- ChatGPT, Grok and other assistants: copy the relevant SKILL.md as instructions into a chat, only with approved data. No native plugin support is implied.

No provider API keys are required by the local engine. Native host invocation, command discovery, permission enforcement and model output quality have not been tested. A skill or prompt is not a sandbox. Do not enable auto-approval.

## Local API

Node 22+; run `npm run api`. It binds to 127.0.0.1 on an ephemeral port and displays a random bearer token in your private terminal. Use a trusted local HTTP client with POST /v1/alignment (or another operation), Content-Type: application/json, Authorization: Bearer followed by the token, and JSON matching examples/. No browser CORS support. Do not expose this development API publicly or proxy it to the internet. No request logging or persistence. Stop the process when finished. The engine checks findings, not actual educational efficacy.

## CLI

```sh
node cli.mjs alignment < examples/alignment.json
node cli.mjs context-budget < examples/context-budget.json
```

Exit 0 means completed without blocking findings; 2 means blocked; 1 means invalid input. Reports go to stdout. No files modified.

## Optional MCP

See [MCP adapter](MCP.md) and the example config in integrations/. Manually opt in; no automatic server startup by the plugin.
