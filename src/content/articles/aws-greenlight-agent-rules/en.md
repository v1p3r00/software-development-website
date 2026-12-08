---
title: "AWS Greenlight turns plain-English rules into hard limits for AI agents"
description: "It converts written rules into formally verified policies that restrict what an agent can do in the Strands Box sandbox."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Split ergonomic keyboard used for programming"
coverCredit: "Photo: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [ai-news, developer-tools]
date: 2026-12-20 04:00
---

Amazon Web Services has introduced Greenlight, a tool that turns rules written in plain English into formally verified policies that limit what an AI agent can do while it runs, IEEE Spectrum reported on 1 December. Translating everyday language into precise logic has long been seen as a very hard problem for computers. Greenlight uses large language models for that step and then checks the result with mathematical methods.

## How it works

Greenlight works together with two earlier AWS releases. Strands Box, a sandbox released in October, catches every action an agent takes that affects the outside world, such as an API call or a file write, and approves or blocks it. By default it blocks everything, so users have to "poke holes in the box" by writing policies. Greenlight automates that step. The policies are written in Dogwood, a language AWS launched in August that is based on first-order temporal logic, which can describe how things change over time.

AWS engineer Marc Brooker gave an example: a personal agent may hold a user's credit card details but may not spend more than 1,000 dollars a month. Rules like that were hard to express in earlier policy languages. Greenlight is a plug-in for coding assistants such as Claude Code, Codex and Kiro. It reads an agent's documentation and logs to work out its job and suggests policies. The rules are converted into Lean, a language for machine-checkable proofs, and AWS's automated reasoning engines check how they interact to find loopholes. Approved policies are compiled to SQL, and each agent action is checked against them, usually adding tens of milliseconds per tool call. Each decision can come with a proof that explains it, and a replay feature runs old agent sessions against new rules.

## Limits

André Platzer of the Karlsruhe Institute of Technology warned that translation errors are possible and that a proof only shows an action does not break the rules as written, not that the rules are right. AWS's Cami Novelli-Killeen said Greenlight is not a "one and done" solution. AWS did not say when it will be generally available or what it will cost.

Source: [IEEE Spectrum](https://spectrum.ieee.org/aws-greenlight-formal-logic-agents), 1 December 2026
