---
title: "Critical Node.js 26 flaw lets malformed JSON crash servers and run code, fix is in 26.15.1"
description: "CVE-2026-143945 is a V8 use-after-free in JSON.parse() rated CVSS 9.8. Node.js 26 users must upgrade to 26.15.1 and restart every process."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Program code on a computer monitor"
coverCredit: "Photo: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-news, security, nodejs, vulnerability]
date: 2026-12-18 07:39
image: /articles/nodejs-26-json-parse-rce/share.jpg
---

The Node.js project has disclosed a critical memory corruption bug in `JSON.parse()` that affects every Node.js 26 release before 26.15.1. Tracked as CVE-2026-143945 and rated 9.8 out of 10 on the CVSS scale, the flaw lets a remote, unauthenticated attacker who can send JSON to a Node.js 26 application crash the process. Under specific conditions it can also be used to run code on the server. Node.js 22 and 24 are not affected.

## What went wrong

The bug sits in V8, the JavaScript engine inside Node.js, not in an npm package or in application code. According to The Hacker News, certain deeply nested, malformed JSON input makes `JSON.parse()` throw the expected SyntaxError, but the error path frees memory that is still in use. That memory is later reused, a classic use-after-free.

The process keeps running with corrupted memory. "Catching the error does not help," the official advisory says. A framework's standard JSON body parser does not block the trigger either. A public GitHub issue filed on November 6 already described a crash after a caught parse failure on input nested about 10,000 arrays deep.

## Affected and fixed versions

- Node.js 26 (LTS): all releases up to and including 26.15.0 are affected. Fixed in 26.15.1.
- Node.js 27 alpha: builds up to 27.0.0-alpha.0.3.0 are affected. Fixed in 27.0.0-alpha.0.4.0.
- Node.js 22 and 24: not affected.

The V8 team committed the upstream fix on October 1, and 26.15.1 backports it. The advisory says the fix shipped in the regular 26.15.1 release on December 12. The Hacker News notes that the release notes and GitHub release give a slightly different date. Version 26.15.0 itself came out only the week before, in a security release that fixed 17 other flaws.

## How dangerous it is in practice

Crashing a process only requires the ability to send JSON to the application, with no login. The code execution exploit shown to the Node.js security team needed three conditions: an endpoint that echoes data back, the exact 26.15.0 binary, and direct access without a reverse proxy. In the team's test, nginx placed in front of the application blocked the exploit.

The advisory warns against reading too much into that. Applications that do not meet those conditions, "including those behind nginx, can still be crashed, and other ways to exploit the same memory corruption may exist. Upgrading is the only fix." At the time of the report there was no public sign of attacks, and the bug was not in CISA's Known Exploited Vulnerabilities catalog.

## AI-assisted discovery

The advisory thanks "Tyler Nighswander in collaboration with Claude and Anthropic Research for reporting this vulnerability, and to the V8 team for fixing it." It does not say which parts of the work were done by the researcher and which by the AI model. The Node.js security team reproduced the exploit itself. In November, Node.js had already fixed five other AI-assisted findings reported by Chris Rohlf working with the same collaborators.

## Why it matters for your business

- Any internet-facing API or web service on Node.js 26 that accepts JSON is exposed to at least a denial of service.
- Run `node --version` everywhere your services run, including CI runners, serverless functions and container images.
- Upgrade to 26.15.1 or later, then restart every Node.js process. Long-running services and containers built from older base images keep the vulnerable binary until they are rebuilt and restarted.
- The project offers no official interim mitigation. A community workaround that checks nesting depth before calling `JSON.parse()` covers only the known trigger and is not endorsed by the project.
- Teams that stayed on Node.js 22 or 24 do not need to act for this bug, but should keep up with the regular security releases.

## What comes next

The project expects users to move to the fixed release now. Further AI-assisted reports are likely, given the run of findings from the same research group this autumn, so teams should plan for more frequent patch cycles on the runtime itself.

Source: [The Hacker News](https://thehackernews.com/2026/12/critical-nodejs-26-jsonparse-flaw-could.html), [Node.js security advisory](https://nodejs.org/en/blog/vulnerability/december-2026-json-parse-vulnerability)
