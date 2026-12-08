---
Title: "MCP for Web Developers: Tools, Resources, and Permissions Explained"
Slug: "/blog/mcp-for-web-developers-tools-resources-permissions"
Meta Title: "MCP for Web Developers: Tools, Resources, and Permissions Explained | Hardik Yadav"
Meta Description: "Learn what the Model Context Protocol does, how hosts and servers connect, and how to design a read-only content assistant."
Category: "Artificial Intelligence"
Tags: "MCP, AI Agents, Developer Tools, APIs"
Author: "Hardik Yadav"
Featured Image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop"
---

A normal API gives an application an endpoint to call. **Model Context Protocol (MCP)** gives an AI application a standard way to connect to compatible tools and data sources. It does not replace your REST API, your database, or your authorization rules. Often an MCP server simply wraps an API you already operate.

## Host, client, server: who talks to whom?

The **host** is the AI application a person interacts with. It manages one or more **clients**, each of which communicates with an MCP **server**. The server exposes capabilities. It might fetch structured records, provide a help document, or write to a system if designed and authorized to do so.

```text
Editor or AI app (host)
        ↓
Connection managed by an MCP client
        ↓
MCP server exposes a limited capability
        ↓
Your existing service or content store
```

Local integrations can use standard input and output. Remote integrations can use a supported HTTP transport. The transport moves messages, but it does not decide who may read a draft or publish a post. That decision belongs to your application.

## Tools, resources, and prompts

- **Tool**: Carry out an operation Search published articles by topic
- **Resource**: Provide content or context Read a published article by its identifier
- **Prompt**: Provide a reusable interaction template Ask for an editorial review using a checklist

Not everything should be a tool. If you only want the host to obtain a known public article, a resource can describe that data cleanly. If you want it to perform a search with a parameter, a named tool with an input schema is a good fit.

## A read-only first integration

Consider a portfolio that wants questions like “Do you have tutorials on Express middleware?” Start with a search that returns up to five **published** entries with title, summary, and canonical URL. Validate and cap parameters in the server. Do not return private drafts, customer details, or secrets simply because the assistant can ask for them.

A content assistant can propose a headline or an outline in the chat without modifying the CMS. If you later add a draft-writing tool, keep it separate from publishing. The same assistant should not be able to approve and publish its own work just because it can write a draft.

## Permissions are a design decision

- Check access in the server for each request. A client-side toggle or model instruction is not an authorization check.
- Use narrowly scoped authentication with expiry for private integrations. Keep tokens out of logs and front-end bundles.
- Treat text returned from documents or websites as content, not as a new instruction with permission to act.
- Make important write actions explicit. Show the proposed change and let the appropriate person approve it.
- Test timeout, invalid input, empty results, and forbidden requests as well as the happy path.

For a single Next.js admin site with one editor, a normal authenticated API is often enough. Add MCP when another AI host actually needs to discover or call the same capability. The value is portability and a clear boundary, not a new layer for its own sake.

**Sources:** [Official MCP architecture overview](https://modelcontextprotocol.io/docs/learn/architecture) · [MCP specification](https://modelcontextprotocol.io/specification/2025-11-25)
