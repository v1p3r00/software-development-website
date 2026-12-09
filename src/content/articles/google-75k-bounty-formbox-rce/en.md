---
title: "Google pays a 75,000 dollar bounty for a code execution bug in its Formbox form service"
description: "Austrian researcher Simon Koeck turned a form error page into server-side code execution and reached a privileged Google service account."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Close-up of an electronic circuit board"
coverCredit: "Photo: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-news, security, reverse-engineering, bug-bounty]
date: 2026-12-09 07:19
---

Google has paid Austrian security researcher Simon Koeck 75,000 dollars for a chain of bugs that let him run code on the servers behind Formbox, an internal Google form service. Koeck published his write-up on Monday, 7 December, after Google fixed the problem in late November. The flaw allowed him to go from submitting a form answer to holding credentials for a Google service account with privileged access.

## How the bug worked

Formbox runs as a separate App Engine application. Koeck found it by following a form submission URL listed in the content security policy of Google's YouTube blog, The Register reported.

The first weakness was server-side template injection. The form's error page escaped HTML special characters, but it still evaluated Django template expressions contained in user input. "The form's error page treated submitted answers as Django template code instead of plain text," Koeck told The Register in an email.

That alone was not enough for full control. A second weakness completed the chain. "Formbox also ran stored form definitions through Python's eval, which turned database write access into code execution," Koeck said. In other words, once he could write to the data that described a form, Python would execute whatever he placed there.

With code running on the server, Koeck extracted an access token and credentials for a Google service account that had privileged access to services linked to Formbox. According to The Register, internal App Engine deployments of this kind can often reach Stubby, Google's internal remote procedure call system. Koeck stopped at that point because he had already shown the impact of the bug.

## A strong year for one researcher

The Formbox payout brings Koeck's 2026 earnings from Google to 165,000 dollars. In October he received 90,000 dollars for a remote code execution flaw in Google's developer documentation platform, DevSite. That bug combined a Flask session cookie signed with its own key and unsafe deserialisation.

Koeck said he used some AI assistance during the research, but that the exploit chain and the steps to build it were his own work.

Google did not publish a separate statement. It fixed the issue before the write-up went public and paid the reward through its Vulnerability Reward Program.

## What it means for you

For developers, the case is a clean example of two old mistakes that still show up in production code. Rendering user input through a template engine, even after escaping HTML, can let attackers run template logic. Passing stored data to `eval()` turns any write access into code execution. Neither problem needs exotic tooling to find, and both are worth searching for in internal tools that rarely get the same review as public products.

For security teams, the route Koeck took is also instructive. He found a little-known internal service through a public content security policy header. Such headers list the domains a site trusts, and they can reveal back-end services that were never meant to be explored. Reviewing what your own CSP headers expose is a cheap check.

Source: [The Register](https://www.theregister.com/security/2026/12/07/google-pays-75k-bounty-for-executing-code-in-feedback-forms/5315091), [Ecosistema Startup](https://ecosistemastartup.com/google-pago-us75-000-por-un-rce-en-su-servicio-formbox/), [The New Stack](https://thenewstack.io/google-devsite-rce-bounty/)
