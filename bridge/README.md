# tzedek-ai-mcp (stdio bridge)

Optional. Most clients connect to the remote server directly at `https://tzedek.me/mcp` (see the [main README](../README.md)). This bridge is for clients that only run local stdio servers.

Zero dependencies, Node 18 or newer. From a clone of this repo:

```json
{ "mcpServers": { "tzedek-ai": { "command": "node", "args": ["/path/to/tzedek-ai-mcp/bridge/bin/tzedek-ai-mcp.js"] } } }
```

Not published to npm. The equivalent with a published package is `npx -y mcp-remote https://tzedek.me/mcp`.

Set `TZEDEK_MCP_URL` to point the bridge at another endpoint.
