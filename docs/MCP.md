# Optional local MCP adapter

An experimental stdio server for legacy handshake revisions 2025-03-26, 2025-06-18 and 2025-11-25. It exposes the eight existing read-only validation tools. It does not implement the newer stateless lifecycle, MCP resources, sampling, tasks, remote HTTP or a complete conformance suite. Native client compatibility is not verified.

Run with Node 22+: `node mcp/server.mjs`. It accepts newline-delimited JSON-RPC on stdin and writes only responses on stdout. It does not read user files, call models or run shell commands. Input lines are capped at 1 MiB. The optional example config requires an absolute path; inspect and manually enable the server in your compatible MCP client. It is not auto-installed with the plugin. Use synthetic or approved data only; the AI client itself may send inputs to its provider. Read the provider's privacy and permission settings before enabling it.

See [MCP documentation](https://modelcontextprotocol.io/) for host-specific configuration. The built-in tests exercise initialization, listing, calling, invalid input and stdio framing, not external client certification.
