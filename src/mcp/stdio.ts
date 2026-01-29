#!/usr/bin/env node
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { createMcpServer } from './server';

async function main() {
  const mcp = await createMcpServer();
  const transport = new StdioServerTransport();
  
  if (mcp.sdkServer) {
    await mcp.sdkServer.connect(transport);
    console.error('MCP server started with stdio transport');
  } else {
    console.error('Failed to initialize MCP server');
    process.exit(1);
  }
}

main().catch(err => {
  console.error('Failed to start MCP server:', err);
  process.exit(1);
});