# Playwright MCP Server Framework

✅ Objective: Implement a Playwright Test Automation Framework that uses Playwright MCP Server codegen output and follows best practices (POM, fixtures, JSON test data, CI).

## Quick start

Prerequisites:
- Node.js 18+ installed
- Playwright and Playwright MCP Server (run via your MCP Server client)

Install dependencies:

```
npm ci
npm run install:playwright
```

Run tests locally:

```
npm test
```

Run tests headed for debug:

```
npm run test:headed
```

Using Playwright MCP Server and codegen

1. Start your Playwright MCP Server (per your environment).
2. In the MCP Server UI, open `https://www.saucedemo.com/` and use the codegen/recorder to generate TypeScript Playwright tests.
3. Save exported/generated files into `mcp-codegen/` and share them with this project so we can convert them into POM-based fixtures and tests.

Project structure (high-level):

- `tests/` - test files that use fixtures and POM
- `pages/` - Page Object Model classes
- `fixtures/` - Playwright fixture definitions that provide POM instances
- `test-data/` - JSON test data used by tests
- `mcp-codegen/` - place MCP Server generated files here

Next step: run Playwright MCP Server codegen against https://www.saucedemo.com/ and add the generated code to `mcp-codegen/` (or upload it here) so I can integrate it into the framework.