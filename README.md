# `@deemerge/mcp-conversation-fire-detector`

A zero-dependency **Model Context Protocol (MCP)** server (both **remote Streamable HTTP** and local `stdio`) that scans Slack, Microsoft Teams, Gmail, Outlook, or WhatsApp threads and surfaces:

- **Silent task owners** (who was `@mentioned` or asked to act and never replied)
- **Committed deadlines vs. tentative dates**
- **Reference IDs & monetary exposure** (`PO-8492`, `MSCU-4921`, `INV-8821`, `SKU-404`, `$14,200`)
- **Buried operational fires** (unraised purchase orders, unanswered pricing inquiries, churn signals, customs holds, unbilled scope creep)

## Option 1: Remote Streamable HTTP (Zero Install, Anonymous)

Connect directly to the hosted stateless endpoint (zero storage, nothing persisted):

```json
{
  "mcpServers": {
    "deemerge-fire-detector": {
      "url": "https://www.deemerge.ai/mcp"
    }
  }
}
```

Or with Claude Code:

```bash
claude mcp add --transport http deemerge-fire-detector https://www.deemerge.ai/mcp
```

## Option 2: Local `stdio`

```json
{
  "mcpServers": {
    "conversation-fire-detector": {
      "command": "npx",
      "args": ["-y", "@deemerge/mcp-conversation-fire-detector"]
    }
  }
}
```

## Tools Exposed

1. `detect_buried_fires({ threadText })` — Full structured fire report + shareable Markdown + recommended execution targets.
2. `extract_silent_owners({ threadText })` — Lists asked-but-silent owners, unowned asks, and hard cutoffs.

## Try & Inspect Online on Glama

Browse the server's tool definitions, check its quality score, or test it directly in your browser using the [MCP Inspector](https://glama.ai/mcp/inspector) via our listings on Glama:

- Server listing: [DEEMERGE Conversation Fire Detector on Glama](https://glama.ai/mcp/servers/@DEEMERGE/mcp-conversation-fire-detector)
- Hosted remote connector: [DEEMERGE Remote MCP Connector on Glama](https://glama.ai/mcp/connectors/ai.deemerge.www/conversation-fire-detector)

[![DEEMERGE Conversation Fire Detector MCP server](https://glama.ai/mcp/connectors/ai.deemerge.www/conversation-fire-detector/badges/score.svg)](https://glama.ai/mcp/connectors/ai.deemerge.www/conversation-fire-detector)

---

### Want this running automatically across Slack, Teams, Gmail, Outlook, WhatsApp & your commerce, accounting, CRM, or ERP tools?

This open-source server runs on-demand over pasted text. If you want continuous cross-channel decision tracking and human-approved AI execution across **Shopify, WooCommerce, BigCommerce, Xero, QuickBooks, Stripe, Odoo, NetSuite, HubSpot, Salesforce, Jira, Linear, Notion, Calendar, and custom MCP servers** (private direct messages are never read, and nothing executes without your approval):

- Live Interactive Sandbox (zero login): **https://www.deemerge.ai/demo**
- Free Browser-Only Buried Fire Checker: **https://www.deemerge.ai/tools/fire-check**
- Live Integrations & Workflows: **https://www.deemerge.ai/integrations**
- Free Founding Pilot (20 teams, no credit card): **https://www.deemerge.ai/demo#apply**

MIT License.
