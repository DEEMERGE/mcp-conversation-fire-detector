# `@deemerge/mcp-conversation-fire-detector`

A zero-dependency **Model Context Protocol (MCP)** server that scans Slack, Microsoft Teams, Gmail, Outlook, or WhatsApp threads and surfaces:

- **Silent task owners** (who was `@mentioned` or asked to act and never replied)
- **Committed deadlines vs. tentative dates**
- **Reference IDs & monetary exposure** (`PO-8492`, `MSCU-4921`, `INV-8821`, `SKU-404`, `$14,200`)
- **Buried operational fires** (unraised purchase orders, unanswered pricing inquiries, churn signals, customs holds, unbilled scope creep)

## Quick Start (Claude Desktop / Cursor / Antigravity)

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

---

### Want this running automatically across Slack, Teams, Gmail, Outlook & your ERP/CRM?

This open-source MCP server runs on-demand over pasted text. If you want continuous cross-channel case threading, workspace business knowledge, and human-approved AI agent execution across **HubSpot, Salesforce, Odoo, NetSuite, Jira, Linear, Notion, Google/Outlook Calendar, and any custom MCP tool**:

- Try the zero-login live board sandbox: **https://www.deemerge.ai/demo**
- Try the free browser-only tool: **https://www.deemerge.ai/tools/fire-check**
- Founding Pilot cohort (20 teams, free, no credit card): **https://www.deemerge.ai/demo#apply**

MIT License.
