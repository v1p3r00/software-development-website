---
title: "Lightpanda 1.0 is out: a headless browser in Zig built for AI agents and automation"
description: "The open source engine ends two years of beta. Its makers report much lower memory use than Chrome, but web compatibility is still incomplete."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Program code on a computer monitor"
coverCredit: "Photo: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-news, open-source, web-development]
date: 2026-12-30 07:34
image: /articles/lightpanda-1-0-headless-browser/share.jpg
---

Lightpanda, an open source headless browser, has reached version 1.0 after two years of beta. InfoQ reported on the release on December 29, 2026. The browser was written from scratch in the Zig programming language and is offered as an alternative to headless Chrome for AI agents, data collection and automated tasks.

A headless browser opens websites without showing a window. Programs use one to test web applications, read pages or fill in forms.

## Why it can be smaller than Chrome

Lightpanda runs the JavaScript on a page and keeps the page structure in memory, but it computes only a partial layout. It does not aim to draw pages the way Chrome does, because its users are programs and not people.

The company behind it has the same name. Its founders previously built BlueBoard, an e-commerce analytics platform that crawled millions of pages with headless Chrome. That experience gave them the idea for their own engine.

## The numbers come from the maker

These results were published by Lightpanda or its partner, not by an independent lab:

- Crawling a 933-page demo site with 25 parallel tasks took 4.81 seconds and 123 MB of memory at peak. Headless Chrome needed 46.70 seconds and 2.0 GB.
- In a Selenium test, 43 supported documentation tests ran up to 4.4 times faster than in Chrome, with about seven times less memory.
- DeveloperHub.io, a partner, says the load on its page rendering service fell to a tenth after it switched.

InfoQ notes that the speed and memory gaps in the crawl test will not apply to every workload.

## Compatibility is the weak point

The same Selenium comparison shows the limit. Of 66 targeted tests, Lightpanda passed 43 and Chrome passed 65.

The project also reports 1,739,845 passing checks in Web Platform Tests, the shared test collection for browsers. In November 2024 the figure was 2,645. About 1.15 million of the current passes come from the text encoding section, mostly from generated character tables, so the total says little about how many real websites work.

## How to connect it

Existing scripts can often stay. Puppeteer, Playwright and ChromeDP connect through the Chrome DevTools Protocol, and Selenium can use WebDriver Classic or WebDriver BiDi. Support for these protocols is not complete.

Version 1.0 enforces CORS by default. This is the browser rule that limits which other websites a page may request data from. Scripts that made such requests from inside a page may therefore stop working. The team recommends leaving the rule on. A switch to turn it off exists as a temporary workaround.

## Why it matters for your business

If you run many automated browser sessions, for example for price monitoring or web testing, lower memory use could mean fewer servers. Measure it on your own pages before you decide:

- Pick a small, typical set of tasks and run it in both browsers.
- Compare the results as well as the speed. A fast run with missing data is worth nothing.
- Keep Chrome for visual checks and screenshots, and as a fallback.
- Read the license. Lightpanda uses AGPL-3.0, which sets conditions if you modify the code and offer it as a network service.

Source: [InfoQ](https://www.infoq.com/news/2026/12/lightpanda-1-zig-browser/)
