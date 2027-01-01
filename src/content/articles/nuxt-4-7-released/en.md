---
title: "Nuxt 4.7 fixes three security flaws, shrinks server output by 43% and tests tools for AI agents"
description: "The Vue-based web framework adds experimental Nitro v3 and WebMCP support. Sites that cache pages with user data should update and then purge their CDN cache."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Classic IBM Model M mechanical keyboard"
coverCredit: "Photo: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-news, programming, web]
date: 2027-01-01 07:05
image: /articles/nuxt-4-7-released/share.jpg
---

Nuxt 4.7, a new version of the open-source framework for building websites with Vue, closes three security flaws and makes the server part of an application much smaller. It also brings two experiments: support for the Nitro v3 server engine and a way to offer page functions to AI agents in the browser. InfoQ covered the release on December 31, 2026, and counts about 350 commits since version 4.6.4.

## The security fixes come first

Two of the three flaws are rated medium.

- **User data in a shared cache.** A site can be affected if it has a wildcard rule for caching (`cache`, `swr` or `isr`) together with a more specific rule for a page. One visitor's `_payload.json` file, which holds the page's data, could then be stored and served to somebody else.
- **Bypassed route rules.** On catch-all pages, an address with unusual slashes could get around rules such as `appMiddleware`. This completes an earlier fix that did not cover everything.
- **Development server.** A low-rated flaw could expose private settings when `nuxt dev` is reachable from an untrusted network. Production sites are not affected by this one.

Updating alone does not clean up files that are already cached. If you use such caching rules on pages with personal data, the Nuxt team advises purging any CDN or edge cache that may hold `_payload.json`.

## Smaller and faster

In the team's measurement of a starter project, server output fell from 2.17 MB to 1.23 MB, which is 43% less. Server rendering rose from 245 to 292 requests per second. The initial download for visitors shrank from 80.4 kB to 66.3 kB.

Nitro is the engine that runs Nuxt on a server. Adding the `nitro` package to a project switches it to version 3, and removing the package switches it back. On a test app with about 170 pages, the home page handled 33% more requests than with Nitro v2. Version 3 is still a release candidate, and the team advises trying it on a branch and keeping it out of production. Route patterns behave differently there. For example, `/blog/*` also matches deeper addresses.

## Tools for AI agents

WebMCP is a proposed way for a website to tell an AI agent in the browser which actions it offers. In Nuxt, a developer can mark a function in a component with a `@tool` comment. Functions tied to the page template can do only what a visitor could do by clicking, and agents cannot trigger disabled buttons.

The feature is off by default. It works only in an early Chrome preview behind a flag, and nothing is registered in other browsers.

Another addition checks configuration. Developers can describe settings with Zod, Valibot or ArkType. If a required value is missing or wrong, the server refuses to start and lists all the problems at once.

## Why it matters for your business

If your site runs on Nuxt, ask your developer three things: which version it uses, whether pages with customer data are cached, and when the update will happen.

The upgrade command is `npx nuxt upgrade --dedupe`. Nuxt 4.7 requires Vue 3.5.46 or newer. DevTools are no longer installed automatically, so teams that use them have to add the package. Test the update on a staging copy, deploy it, and purge the cache afterwards.

Nitro v3 and WebMCP can wait. They are worth a test branch if you plan to let AI agents book, search or order on your site.

Source: [Nuxt](https://nuxt.com/blog/v4-7), [InfoQ](https://www.infoq.com/news/2026/12/nuxt-4-7-mcp/)
