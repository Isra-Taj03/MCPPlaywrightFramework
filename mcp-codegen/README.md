# MCP Codegen Output

Place Playwright MCP Server codegen exported files here.

Suggested steps:

1. Start Playwright MCP Server and open `https://www.saucedemo.com/` in the recorder.
2. Record the login and order flows using the recorder/codegen tool.
3. Export the code as TypeScript.
4. Save/export the generated files into this folder (e.g., `mcp-login.ts`, `mcp-order.ts`).

After saving, notify me or paste those files and I'll convert them into POM classes and fixtures and integrate them into `tests/` (ensuring all automation runs via MCP Server).