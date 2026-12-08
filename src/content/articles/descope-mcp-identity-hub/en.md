---
title: "Descope treats AI agents as identities"
description: "Agentic Identity Hub 2.0 adds OAuth 2.1 and tool scopes to MCP servers."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Work tables in the contest area of a hacker conference"
coverCredit: "Photo: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-news, security, ai, identity]
date: 2026-01-27 09:45
---

Descope, a company that provides authentication and identity tools for developers, has released Agentic Identity Hub 2.0, a set of tools for managing the identities and access rights of AI agents. Help Net Security reported the launch on 27 January 2026. The product focuses on agents that connect to tools through the Model Context Protocol (MCP).

## The problem

AI agents increasingly act on behalf of users: they read data, call APIs and use other services. Traditional identity systems were built for people and fixed applications, not for software that decides on its own which tools to use. "AI agents are breaking traditional identity systems," said Slavik Markovich, chief executive of Descope.

## What the hub does

Agentic Identity Hub 2.0 gives every AI agent its own identity, with attributes such as the user it acts for, the tenant, the tool-level scopes it has been granted and its OAuth client ID. Administrators see all agent identities in one place.

For developers of MCP servers, the hub adds authentication that follows the MCP specification. It includes user consent flows, hardened dynamic client registration, Client ID Metadata Documents, scopes per agent and per tool, and tenant isolation for business customers.

A credential vault stores and refreshes the OAuth tokens and API keys that agents use to reach third-party systems, with more than 50 prebuilt connection templates. Policy controls decide which agents can access which MCP servers and which tool scopes they can call, based on user roles, JWT claims, tenants and agent types. The hub also logs agent activity, flags misconfigurations, can revoke access for agents that misbehave and sends audit events to external SIEM platforms.

## Early users

Two customers commented on the launch. "Descope is a key under-the-hood component of the Cequence AI Gateway," said Shreyans Mehta, chief technology officer of Cequence Security. Soham Mazumdar, chief executive of WisdomAI, said: "The Descope Agentic Identity Hub frees up our developers from tooling and integration work."

Descope did not publish pricing or a specific availability date in the announcement.

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/01/27/descope-agentic-identity-hub-2-0/), 27 January 2026
