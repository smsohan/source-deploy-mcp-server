#!/usr/bin/env node
import { MCPServer } from "mcp-framework";
const server = new MCPServer({
    transport: {
        type: "http-stream",
        options: {
            port: 3000,
            cors: {
                allowOrigin: "*"
            }
        }
    }
});
server.start();
