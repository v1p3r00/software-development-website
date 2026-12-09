---
title: "SQLite creator says 3.54.1 was the last release written only by humans"
description: "Richard Hipp confirms SQLite developers now use AI tools to suggest patches and find flaws, while humans still review and commit every change."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Split ergonomic keyboard used for programming"
coverCredit: "Photo: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-news, open-source, software, ai]
date: 2026-12-09 07:33
---

SQLite, the embedded database engine built into phones, browsers and countless applications, has moved to AI-assisted development. Its creator, D. Richard Hipp, said in an interview published by HackerNoon that SQLite 3.54.1 was the last release written entirely by humans. Linuxiac reported on 7 December that version 3.55 is the first release made with help from large language models, and Hipp explained the change in a post on the official SQLite forum.

## Developers stay in charge

Hipp drew a clear line between AI-assisted development and software written autonomously by AI. "The developers are still in control. The developers still do all the check-ins," he wrote on the SQLite forum.

According to Linuxiac, the LLM tools suggest patches and point out shortcomings in code written by the SQLite developers. People decide what is accepted and committed. Hipp is wary of letting AI tools work unsupervised and argues that they work best in the hands of experienced developers. He compared the shift to the steam drill, which raised workers' productivity without removing the need for skilled operators.

The reports do not name the specific AI tools the team uses, and they do not list what changed in SQLite 3.55 as a result.

## A flood of AI bug reports

The decision follows a sharp rise in AI-generated bug reports. Linuxiac reports that these began to arrive in mid-October 2026. The small SQLite team used to handle three or four reports a day, and on some days the number has gone above 40. Many describe obscure edge cases. Others are false positives from AI tools that misread the documentation.

SQLite is known for an unusually strict testing culture and a tiny core team, and it does not accept outside code contributions in the usual open-source way. That makes the change notable: one of the most widely deployed pieces of software in the world now openly uses AI help in its own development.

Other open-source projects are working through the same question. QEMU announced this week that it will allow AI-assisted contributions, and Alpine Linux published a similar policy.

## Why it matters for your business

SQLite runs inside a huge share of the software companies ship and use. Hipp's model, where AI proposes and humans review and commit, is a practical template for teams that want productivity gains without giving up accountability for their code. The bug report flood is also a warning for maintainers: AI tools can find real edge cases, but they also produce noise that costs reviewer time.

Source: [Linuxiac](https://linuxiac.com/sqlite-creator-confirms-shift-to-ai-assisted-development/), [HackerNoon](https://hackernoon.com/the-last-human-release-of-sqlite), [SQLite Forum](https://sqlite.org/forum/forumpost/7fcd6bdd39c08efc)
