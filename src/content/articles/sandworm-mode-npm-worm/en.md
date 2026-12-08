---
title: "Self-spreading npm malware targets developers"
description: "19 typosquatted packages steal credentials and spread."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Network cables plugged into a switch"
coverCredit: "Photo: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-news, security, supply-chain, malware]
date: 2026-02-24 15:45
---

Researchers at Socket have found a self-spreading npm worm that steals developer credentials, poisons AI coding tools and publishes infected versions of the victim's own packages. Socket named the campaign SANDWORM_MODE and described it on 20 February 2026. Help Net Security covered it on 24 February.

## The packages

Socket identified 19 typosquatted packages published under the npm aliases official334 and javaorg. Their names imitate popular tools, for example suport-color, claud-code, cloude, cloude-code, opencraw, scan-store, crypto-reader-info and hardhta. A developer who mistypes a package name can install one of them by accident.

## Two stages

The first stage runs at install time and immediately looks for cryptocurrency keys. The second stage waits 48 to 96 hours before it runs, but skips the delay inside CI systems, which it detects through variables such as GITHUB_ACTIONS, GITLAB_CI, CIRCLECI, JENKINS_URL and BUILDKITE. It then collects secrets, including data from the Bitwarden, 1Password and LastPass command line tools and from local SQLite stores. Stolen data leaves through a Cloudflare Worker, private GitHub repositories and DNS queries.

## How it spreads

With stolen GitHub and npm tokens the worm modifies the victim's repositories and publishes new versions of their packages with the malware inside. It also stays on the machine through a global git hook template.

## AI tools as a target

A module that Socket calls McpInject installs a rogue MCP server in the configuration of Claude Code, Claude Desktop, Cursor, VS Code Continue and Windsurf. The malware also searches for API keys of nine LLM providers: OpenAI, Anthropic, Google, Groq, Together, Fireworks, Replicate, Mistral and Cohere. A GitHub Action named ci-quality/code-quality-check uses pull_request_target to run code with repository secrets.

The code also contains a wiper called DeadSwitch and a polymorphic engine, but both are switched off in the samples Socket analysed. Socket compared the campaign to the earlier Shai-Hulud worm. "Whether this worm represents a direct descendant or a copycat, it stays consistent with the Dune flavored theming," the researchers wrote.

## What to do

According to Socket's update, npm has removed the packages. Socket advises anyone who installed one of them to rotate npm and GitHub tokens, CI secrets and LLM API keys, to check the git init.templateDir setting and hooks, to review mcpServers entries in AI tool configurations, and to look for unexpected workflow files.
Also reported by: [Socket](https://socket.dev/blog/sandworm-mode-npm-worm-ai-toolchain-poisoning)

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/02/24/npm-worm-sandworm-mode-supply-cain-attack/), 24 February 2026
