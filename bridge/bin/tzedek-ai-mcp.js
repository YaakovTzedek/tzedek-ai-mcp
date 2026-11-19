#!/usr/bin/env node
// stdio <-> Streamable HTTP bridge for the Learn AI MCP server (https://tzedek.me/mcp).
// Zero dependencies. Reads one JSON-RPC message per line on stdin, POSTs it to the remote
// server and writes the JSON response as one line on stdout. Logs go to stderr only.
// Override the endpoint with TZEDEK_MCP_URL.
import { createInterface } from "node:readline";

const URL_ = process.env.TZEDEK_MCP_URL || "https://tzedek.me/mcp";
let protocolVersion = null;
const log = (...a) => process.stderr.write(`[tzedek-ai-mcp] ${a.join(" ")}\n`);
const out = (obj) => process.stdout.write(JSON.stringify(obj) + "\n");

async function forward(line) {
  let msg;
  try {
    msg = JSON.parse(line);
  } catch {
    return out({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
  }
  const headers = { "content-type": "application/json", accept: "application/json, text/event-stream", "user-agent": "tzedek-ai-mcp-bridge/1.0" };
  if (protocolVersion && msg.method !== "initialize") headers["mcp-protocol-version"] = protocolVersion;
  try {
    const res = await fetch(URL_, { method: "POST", headers, body: line });
    if (res.status === 202 || msg.id === undefined) return; // notification
    const text = await res.text();
    let body;
    if ((res.headers.get("content-type") || "").includes("text/event-stream")) {
      const data = text.split("\n").filter((l) => l.startsWith("data:")).map((l) => l.slice(5).trim()).pop();
      body = data ? JSON.parse(data) : null;
    } else {
      body = text ? JSON.parse(text) : null;
    }
    if (!body) throw new Error(`empty response (HTTP ${res.status})`);
    if (msg.method === "initialize" && body.result?.protocolVersion) protocolVersion = body.result.protocolVersion;
    out(body);
  } catch (e) {
    log("request failed:", e.message);
    out({ jsonrpc: "2.0", id: msg.id ?? null, error: { code: -32603, message: `Bridge could not reach ${URL_}: ${e.message}` } });
  }
}

const rl = createInterface({ input: process.stdin });
const queue = [];
let busy = false;
async function pump() {
  if (busy) return;
  busy = true;
  while (queue.length) await forward(queue.shift());
  busy = false;
}
rl.on("line", (l) => {
  if (l.trim()) {
    queue.push(l);
    pump();
  }
});
rl.on("close", async () => {
  while (busy || queue.length) await new Promise((r) => setTimeout(r, 20));
  process.exit(0);
});
log(`bridging stdio to ${URL_}`);
