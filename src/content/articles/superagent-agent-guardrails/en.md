---
title: "Superagent is an open source framework for AI agent guardrails"
description: "Developers can control what agents access and do."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Work tables in the contest area of a hacker conference"
coverCredit: "Photo: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-news, security, ai, open-source]
date: 2025-12-29 08:45
---

Superagent is an open-source framework for building, running and controlling AI agents with safety built into the workflow. Help Net Security featured the project on 29 December 2025. It is available for free on GitHub under the superagent-ai organisation.

## The problem it targets

AI agents increasingly call APIs, read data sources and use external services on their own. That gives them more ways to cause harm, for example by leaking sensitive data or running an action they should not. Superagent is aimed at environments where agents work with such systems and need clear limits.

## Roles, permissions and guardrails

Developers define agents with specific roles and permissions. Guardrails restrict which APIs an agent may call, which data it may access and which execution paths it may take. These rules are set in configuration and enforced at runtime, so they do not depend on the agent following instructions in a prompt.

The framework also supports tool calling, memory and orchestration across several agents. It works with common language model providers and runs as a service with APIs for integration. Developers can extend it with their own tools.

## The Safety Agent

A component called the Safety Agent evaluates actions before an agent executes them. It applies rules about data sensitivity, tool use and operational boundaries. The policies are declarative. When an action breaks a rule, Superagent can block it, modify it or only log it.

## Logging and auditing

Agent interactions can be logged and inspected. According to Help Net Security, this helps with debugging, with audits and with incident response when something goes wrong.

The source code is on GitHub at github.com/superagent-ai/superagent.

Source: [Help Net Security](https://www.helpnetsecurity.com/2025/12/29/superagent-framework-guardrails-agentic-ai/), 29 December 2025
