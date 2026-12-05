# Learn AI MCP Server by Yaakov Tzedek (tzedek.me)

[![MCP](https://img.shields.io/badge/MCP-remote%20server-0A84FF)](https://tzedek.me/en/mcp)
[![Endpoint](https://img.shields.io/badge/endpoint-tzedek.me%2Fmcp-2EC4E6)](https://tzedek.me/en/mcp)
[![Auth](https://img.shields.io/badge/auth-none-brightgreen)](#connect)
[![Read only](https://img.shields.io/badge/tools-read--only-brightgreen)](#tools)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![Install in Cursor](https://img.shields.io/badge/Cursor-Install-black?logo=cursor)](cursor://anysphere.cursor-deeplink/mcp/install?name=tzedek-ai&config=eyJ1cmwiOiJodHRwczovL3R6ZWRlay5tZS9tY3AifQ==)
[![Install in VS Code](https://img.shields.io/badge/VS%20Code-Install-007ACC?logo=visualstudiocode)](https://vscode.dev/redirect/mcp/install?name=tzedek-ai&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ftzedek.me%2Fmcp%22%7D)
[![Learn AI with Yaakov Tzedek MCP connector](https://glama.ai/mcp/connectors/io.github.YaakovTzedek/tzedek-ai-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.YaakovTzedek/tzedek-ai-mcp)

**A free, public Model Context Protocol (MCP) server that teaches AI.** Connect it to Claude, ChatGPT, Cursor, VS Code, Grok or any MCP client, and your AI assistant can search and read practical AI guides, browse AI courses with their full syllabus, build a learning path for your goal, and brief you on the latest AI news. All content comes from [tzedek.me](https://tzedek.me/en), the site of Yaakov Tzedek, an Israeli AI lecturer and implementer. Every answer links back to its source.

- **Remote URL:** `https://tzedek.me/mcp`
- **Transport:** Streamable HTTP · **Auth:** none · **Tools:** read-only
- **Languages:** English (`lang: "en"`, default) and Hebrew (`lang: "he"`, the larger library)
- **Docs page:** [tzedek.me/en/mcp](https://tzedek.me/en/mcp)

Topics covered: Claude, Claude Code, ChatGPT, AI agents, MCP, n8n and automation, Cursor and vibe coding, Gemini, AI video, AI images, AI music, AI for marketing and AI for business.

## What's inside

| Library | Source |
|---|---|
| Practical AI guides and tutorials (30+ in English, 450+ in Hebrew) | [tzedek.me/en/blog](https://tzedek.me/en/blog) |
| Daily AI news | [tzedek.me/en/blog](https://tzedek.me/en/blog) |
| AI course catalogue: video courses and short interactive courses, with syllabus, free preview lessons and the price shown on the site | [tzedek.me/en/academy](https://tzedek.me/en/academy) |
| AI TV, the AI learning app for iPhone, Android, web and TV | [tzedek.me/en/ai-tv](https://tzedek.me/en/ai-tv) |

## Connect

### Claude.ai and Claude Desktop
Settings → **Connectors** → **Add custom connector** → paste `https://tzedek.me/mcp` → leave authentication empty → **Add**.

### Claude Code
```bash
claude mcp add --transport http tzedek-ai https://tzedek.me/mcp
```
Or in a project's `.mcp.json`:
```json
{ "mcpServers": { "tzedek-ai": { "type": "http", "url": "https://tzedek.me/mcp" } } }
```

### ChatGPT (developer mode)
Settings → **Apps** → **Advanced settings** → turn on **Developer mode** → **Create app** → MCP server URL `https://tzedek.me/mcp` → **No authentication**.

### Cursor
`~/.cursor/mcp.json` (or click the install badge above):
```json
{ "mcpServers": { "tzedek-ai": { "url": "https://tzedek.me/mcp" } } }
```

### VS Code (GitHub Copilot agent mode)
`.vscode/mcp.json` (or click the install badge above):
```json
{ "servers": { "tzedek-ai": { "type": "http", "url": "https://tzedek.me/mcp" } } }
```

### Windsurf
`~/.codeium/windsurf/mcp_config.json`:
```json
{ "mcpServers": { "tzedek-ai": { "serverUrl": "https://tzedek.me/mcp" } } }
```

### Grok (xAI API, remote MCP tool)
Add this to the `tools` of your request:
```json
{
  "tools": [{ "type": "mcp", "server_url": "https://tzedek.me/mcp", "server_label": "tzedek-ai" }]
}
```

### Clients that only speak stdio
```json
{ "mcpServers": { "tzedek-ai": { "command": "npx", "args": ["-y", "mcp-remote", "https://tzedek.me/mcp"] } } }
```
This repo also contains a tiny zero-dependency stdio bridge in [`bridge/`](bridge) that you can run from a clone: `node bridge/bin/tzedek-ai-mcp.js`.

## Tools

| Tool | What it does | Example arguments |
|---|---|---|
| `search_guides` | Search the AI guides; returns title, summary, date and url | `{"query": "Claude Code skills", "lang": "en", "limit": 3}` |
| `get_guide` | The full guide as clean markdown, with its canonical url and FAQ | `{"slug": "cursor-guide", "lang": "en"}` |
| `list_courses` | The AI course catalogue, filtered by topic (`agents`, `claude`, `chatgpt`, `build`, `video`, `google`, `work`, `models` or free text) or kind | `{"lang": "en", "topic": "agents"}` |
| `get_course` | One course: description, syllabus (lesson titles), lesson count, free preview lessons, price and url | `{"slug": "claude-code-video-course", "lang": "en"}` |
| `latest_ai_news` | The latest AI news articles, newest first | `{"lang": "en", "limit": 5}` |
| `get_learning_path` | An ordered path for a goal: a quick interactive course, free guides, then the full video course | `{"goal": "build AI agents for my business"}` |
| `about_ai_tv` | What the AI TV app is, platforms, plans and download links | `{}` |

Every tool is annotated `readOnlyHint: true`, `destructiveHint: false`. Nothing on this server can write, send or buy anything, and it never returns paid lesson videos or paid lesson content.

## Prompts

| Prompt | Arguments |
|---|---|
| `teach_me` | `topic`, optional `lang` |
| `plan_my_learning` | `goal`, optional `lang` |
| `ai_news_briefing` | optional `lang` |

Resources: `tzedek://about`, `tzedek://topics`.

## Example questions

- "Use tzedek-ai to teach me how Claude Code skills work."
- "I run a small business. Build me a learning path for AI agents."
- "Which AI video courses are there, and what is in the Claude Code syllabus?"
- "Brief me on this week's AI news."
- "What is the AI TV app and where do I download it?"

## Test it

```bash
npx @modelcontextprotocol/inspector --cli https://tzedek.me/mcp --transport http --method tools/list
```

Or with curl:

```bash
curl -s https://tzedek.me/mcp \
  -H 'content-type: application/json' -H 'accept: application/json, text/event-stream' \
  -H 'mcp-protocol-version: 2025-11-25' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"search_guides","arguments":{"query":"MCP"}}}'
```

## Protocol notes

- One endpoint serves MCP 2026-07-28 (stateless, `server/discover`) and 2025-11-25 / 2025-06-18 / 2025-03-26 / 2024-11-05 (`initialize`, sessionless).
- `https://tzedek.me/api/mcp` is the same server.
- Links in results carry `utm_source=mcp`. No personal data is requested or stored.
- Fair use: requests are rate limited per IP.

## About

Built by [Yaakov Tzedek](https://tzedek.me/en/about), an AI lecturer and implementer who helps organizations put AI to work through [lectures](https://tzedek.me/en/ai-lectures), [workshops](https://tzedek.me/en/ai-workshops) and [AI implementation](https://tzedek.me/en/ai-implementation). Learn on your phone with the [AI TV app](https://tzedek.me/en/ai-tv).

`server.json` describes this server for the [official MCP Registry](https://registry.modelcontextprotocol.io).

## Cursor marketplace plugin

This repository also contains the Cursor / Grok Bot plugin wrapper (`plugin.json`, `mcp.json`, `assets/logo.png`). It only points the client at the hosted server. There is nothing to install and no API key.

- Docs: https://tzedek.me/en/mcp
- Privacy: https://tzedek.me/en/privacy
- Support: office@tzedek.media or https://tzedek.me/en/contact

## License

[MIT](LICENSE) for the code and configuration in this repository. The guides and courses themselves remain © Yaakov Tzedek; the server lets assistants read and cite them with a link.
