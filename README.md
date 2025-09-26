1. Build the MCP server: `npm run build`
2. Run the MCP Server: `npm run start`
3. Add the MCP server to your Gemini Extensions:  `~/.gemini/extensions/source-deploy/gemini-extension.json`

```json
{
  "name": "SourceDeploy",
  "version": "1.0.0",
  "mcpServers": {
    "source-deploy": {
      "httpUrl": "http://localhost:3000/mcp",
      "timeout": 300000
    }
  }
}
```

4. Try the MCP Server: `$ deploy @sample-go/`

Please note that the actual deploy logic is not plugged. Here's a sample chat:

![sample chat](./sample-chat.png)
