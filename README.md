# `@deemerge/mcp-conversation-fire-detector`

A zero-dependency **Model Context Protocol (MCP)** server (both hosted **remote Streamable HTTP** and local `stdio`) that scans Slack, Microsoft Teams, Gmail, Outlook, or WhatsApp threads and surfaces:

- **Silent task owners** (who was `@mentioned` or asked to act and never replied)
- **Committed deadlines vs. tentative dates**
- **Reference IDs & monetary exposure** (`PO-8492`, `Order #4812`, `MSCU-4921`, `INV-8821`, `SKU-404`, `$14,200`)
- **Buried operational fires** (unraised purchase orders, unanswered pricing inquiries, churn signals, customs/freight holds, unbilled scope creep)

Zero storage, zero API key required, zero telemetry on submitted text.

## Option 1: Remote Streamable HTTP (Zero Install — Claude, Cursor, Windsurf, Smithery)

Connect directly to the hosted stateless endpoint at **`https://www.deemerge.ai/mcp`**:

```json
{
  "mcpServers": {
    "deemerge-fire-detector": {
      "url": "https://www.deemerge.ai/mcp"
    }
  }
}
```

Or add directly in **Claude Code**:

```bash
claude mcp add --transport http deemerge-fire-detector https://www.deemerge.ai/mcp
```

## Option 2: Run Locally via `stdio` (Node.js 18+, Zero Dependencies)

```bash
git clone https://github.com/DEEMERGE/mcp-conversation-fire-detector.git
cd mcp-conversation-fire-detector
node bin/server.mjs
```

Configure in Claude Desktop or Cursor `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "deemerge-fire-detector": {
      "command": "node",
      "args": ["/absolute/path/to/mcp-conversation-fire-detector/bin/server.mjs"]
    }
  }
}
```

## Option 3: ChatGPT Custom GPT Action (OpenAPI 3.1)

Prefer ChatGPT? Import our stateless OpenAPI 3.1 schema directly into a Custom GPT Action (no authentication required):

- OpenAPI Schema: **`https://www.deemerge.ai/openapi-fire-check.json`**
- REST Endpoint: `POST https://www.deemerge.ai/api/tools/fire-check` with `{ "threadText": "..." }`

## Tools Exposed

1. `detect_buried_fires({ threadText })` — Full structured risk report (`riskScore`, `severityLevel`, `silentOwners`, `unownedAsks`, `committedDeadlines`, `refIds`, `amounts`, `fires`, `suggestedApps`, `shareableMarkdown`).
2. `extract_silent_owners({ threadText })` — Returns asked-but-silent owners, unowned asks, and committed cutoffs.

## Try & Inspect Online

- Hosted remote connector on Glama: [DEEMERGE Remote MCP Connector](https://glama.ai/mcp/connectors/ai.deemerge.www/conversation-fire-detector)
- Server listing on Glama: [DEEMERGE Conversation Fire Detector](https://glama.ai/mcp/servers/@DEEMERGE/mcp-conversation-fire-detector)
- Browser-only version (runs 100% locally in JS): [DEEMERGE Buried Fire Checker](https://www.deemerge.ai/tools/fire-check)
- All 7 Free Browser Operations Tools: [DEEMERGE Free Tools Hub](https://www.deemerge.ai/tools)

[![DEEMERGE Conversation Fire Detector MCP server](https://glama.ai/mcp/connectors/ai.deemerge.www/conversation-fire-detector/badges/score.svg)](https://glama.ai/mcp/connectors/ai.deemerge.www/conversation-fire-detector)

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-deemerge-mcp-conversation-fire-detector-4071b78c/badge.svg)](https://www.tensorblock.co/mcp/servers/github-deemerge-mcp-conversation-fire-detector-4071b78c)

---

### Want this running continuously across Slack, Teams, Gmail, Outlook, WhatsApp & your back-office tools?

This open-source server runs on demand over pasted text. DEEMERGE connects directly to selected team channels and mailboxes (private direct messages are never read) and lets AI agents draft replies and human-approved actions in **Shopify, WooCommerce, BigCommerce, Xero, QuickBooks, Stripe, Odoo, NetSuite, HubSpot, Salesforce, Jira, Linear, Notion, Calendar, and custom MCP servers**:

- Live Interactive Sandbox (zero login): **https://www.deemerge.ai/demo**
- Live Integrations & Blueprints: **https://www.deemerge.ai/integrations**
- Free Founding Pilot (20 teams, no credit card): **https://www.deemerge.ai/demo#apply**

MIT License.
