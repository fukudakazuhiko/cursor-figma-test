# cursor-figma-test

Test repository for Figma MCP integration with Cursor.

## Setup

### Option 1: Install the Figma plugin (recommended)

In Cursor Agent chat, run:

```
/add-plugin figma
```

Then open **Cursor Settings → Tools & MCP**, find Figma, and click **Connect** to complete OAuth.

The plugin bundles the Figma MCP server, agent skills (design-to-code, Code Connect, etc.), and asset-handling rules.

### Option 2: Use project MCP configuration

This repository includes a project-scoped MCP configuration at `.cursor/mcp.json` that points to the remote Figma MCP server:

- Server URL: `https://mcp.figma.com/mcp`

After opening the project in Cursor, authenticate with Figma under **Settings → Tools & MCP → Connect**.

## Usage

1. Copy a link to a Figma frame or layer (must include `node-id`).
2. Ask the agent to implement the design, for example:

   ```
   Implement this Figma design: https://www.figma.com/design/...?node-id=...
   ```

The agent can use Figma MCP tools such as `get_design_context`, `get_screenshot`, and `get_variable_defs`.

## Implemented design

Figma node `9131:50804` — **クイックナビゲーター：弥生給与（やよいの給与計算）からの移行情報**

A Vite + React + TypeScript app implementing the 5-step Pendo tutorial for the 明細（入力） screen.

```bash
npm install
npm run dev
```

Open `http://localhost:5173` to view the interactive tutorial walkthrough.

## References

- [Figma MCP server documentation](https://developers.figma.com/docs/figma-mcp-server/)
- [Cursor and Figma setup guide](https://help.figma.com/hc/en-us/articles/39889260656407-Cursor-and-Figma-Set-up-the-MCP-server)
- [Figma plugin on Cursor Marketplace](https://cursor.com/marketplace/figma)
