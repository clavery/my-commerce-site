## Salesforce B2C Commerce

Use available B2C Commerce skills and MCP tools for relevant tasks:

- Development: platform documentation, storefront development, debugging,
  logs, and deployment. i.e. `skills_read`, `docs_search`, `docs_read`, and related
  MCP tools for skills and documentation
- Administration and merchandising: job and checkout investigations,
  products, promotions, site operations, and analytics are also available.

Consult relevant skills and operational runbooks. When the B2C MCP is
connected, discover its tools before using shell commands, direct HTTP
requests, or browser automation. Prefer dedicated tools. For other supported
API operations, use `scapi_search` to discover APIs and inspect schemas, then
`scapi_execute` to call APIs, compose workflows, and filter results. If the
MCP is unavailable or lacks a capability, follow available skills (`skills_read` and docs tools) and use
the B2C CLI (`b2c`) where appropriate.

Use existing project configuration. Ask if the target instance or site
is unclear. The default configured instance is usually the preference when not otherwise specified

prefer ecdn APIs in the scapi_search and execute code mode tools for ecdn analysis

never read my dw.json yourself; always go through the tools
