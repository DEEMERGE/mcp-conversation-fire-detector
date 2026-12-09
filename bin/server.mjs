#!/usr/bin/env node
/**
 * Zero-dependency Model Context Protocol (MCP) stdio server (JSON-RPC 2.0).
 * Exposes two tools to Claude Desktop, Cursor, Antigravity, or any MCP client:
 *   - detect_buried_fires
 *   - extract_silent_owners
 */
import fs from "node:fs";
import readline from "node:readline";
import { fileURLToPath } from "node:url";
import { analyzeThread } from "../lib/fire-analyzer.mjs";

const PROTOCOL_VERSION = "2024-11-05";

export const MCP_TOOLS = [
  {
    name: "detect_buried_fires",
    description:
      "Scan a pasted Slack, Microsoft Teams, Gmail, Outlook, or WhatsApp thread to detect silent owners, hard deadlines, reference IDs (PO/INV/BOL/MSCU/SKU), monetary exposure, and recommended human-approved agent actions.",
    inputSchema: {
      type: "object",
      properties: {
        threadText: {
          type: "string",
          description: "Raw or anonymized conversation lines (e.g. 'Sender (Channel): message').",
        },
      },
      required: ["threadText"],
    },
  },
  {
    name: "extract_silent_owners",
    description:
      "Identify people who were @mentioned or asked to take action in a workplace thread and have not replied since.",
    inputSchema: {
      type: "object",
      properties: {
        threadText: {
          type: "string",
          description: "Conversation text to analyze.",
        },
      },
      required: ["threadText"],
    },
  },
];

export function handleJsonRpcMessage(msg) {
  if (!msg || typeof msg !== "object" || msg.jsonrpc !== "2.0") {
    return {
      jsonrpc: "2.0",
      id: msg?.id ?? null,
      error: { code: -32600, message: "Invalid JSON-RPC 2.0 request" },
    };
  }

  // Notifications carry no id and expect no response
  if (msg.method === "notifications/initialized" || msg.id === undefined) {
    return null;
  }

  if (msg.method === "initialize") {
    return {
      jsonrpc: "2.0",
      id: msg.id,
      result: {
        protocolVersion: PROTOCOL_VERSION,
        capabilities: { tools: {} },
        serverInfo: {
          name: "@deemerge/mcp-conversation-fire-detector",
          version: "1.0.0",
        },
      },
    };
  }

  if (msg.method === "tools/list") {
    return {
      jsonrpc: "2.0",
      id: msg.id,
      result: { tools: MCP_TOOLS },
    };
  }

  if (msg.method === "tools/call") {
    const toolName = msg.params?.name;
    const args = msg.params?.arguments || {};

    if (toolName === "detect_buried_fires") {
      const analysis = analyzeThread(args.threadText);
      return {
        jsonrpc: "2.0",
        id: msg.id,
        result: {
          content: [{ type: "text", text: JSON.stringify(analysis, null, 2) }],
          isError: !analysis.ok,
        },
      };
    }

    if (toolName === "extract_silent_owners") {
      const analysis = analyzeThread(args.threadText);
      const out = analysis.ok
        ? {
            ok: true,
            silentOwners: analysis.silentOwners,
            unownedAsks: analysis.unownedAsks,
            committedDeadlines: analysis.committedDeadlines,
          }
        : analysis;
      return {
        jsonrpc: "2.0",
        id: msg.id,
        result: {
          content: [{ type: "text", text: JSON.stringify(out, null, 2) }],
          isError: !analysis.ok,
        },
      };
    }

    return {
      jsonrpc: "2.0",
      id: msg.id,
      error: { code: -32601, message: `Unknown tool: ${toolName}` },
    };
  }

  return {
    jsonrpc: "2.0",
    id: msg.id,
    error: { code: -32601, message: `Method not found: ${msg.method}` },
  };
}

// Run stdio transport when invoked directly as a CLI MCP server (handles symlinks like /tmp or npx)
const isMain =
  process.argv[1] &&
  fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url));
if (isMain) {
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  rl.on("line", (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    try {
      const req = JSON.parse(trimmed);
      const resp = handleJsonRpcMessage(req);
      if (resp) process.stdout.write(JSON.stringify(resp) + "\n");
    } catch {
      process.stdout.write(
        JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }) + "\n"
      );
    }
  });
}
