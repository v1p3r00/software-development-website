---
title: "Anthropic bans using Claude to find new ways to break encryption"
description: "A Usage Policy update from 8 December bars work on breaking widely used cryptography. New safeguards run on Opus 5.5, Fable 5.2 and Mythos 5.2."
cover: "/images/library/lib-ai-neural-2/cover.webp"
coverAlt: "Rows of supercomputer racks at a NASA facility"
coverCredit: "Photo: Trower, NASA / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Columbia_Supercomputer_-_NASA_Advanced_Supercomputing_Facility.jpg"
tags: [it-news, ai, regulation, encryption]
date: 2026-12-09 07:46
---

Anthropic has changed its Usage Policy to forbid using Claude to develop new or improved methods for breaking widely used cryptography. The company announced the change in its Claude changelog on 8 December 2026 and said it applies "starting today". Alongside the rule, Anthropic switched on expanded technical safeguards that try to detect and block such requests on its most capable models.

## What is banned and what is not

According to the changelog, the policy now prohibits using Claude "to develop novel or improved methods to break widely used cryptography" and to "solve the mathematical problems its security relies on". The ban covers research into new attacks on today's standard algorithms, on the post-quantum algorithms meant to replace them, and on the design of secure communication protocols. Requests caught by the system are labelled under a new "cryptanalysis" category.

Anthropic lists several kinds of work it does not want to restrict. Developers can still use Claude to add encryption to an application, to find bugs in cryptographic code, to fix flaws such as outdated cipher suites or weak random seeds, and to update code to current best practice. Work on quantum algorithms that have nothing to do with cryptography is also allowed.

The company admits the filters will not be precise. It says the safeguards may block some legitimate work, including the design of new cryptography and mathematical research that overlaps with it, such as number theory and computational complexity theory. They may also flag permitted requests by mistake. Users of Claude Code can report false positives with the `/feedback` command.

The expanded safeguards run on Claude Opus 5.5, Fable 5.2 and Mythos 5.2. Anthropic expects them to affect fewer than 0.006 percent of sessions on Opus. The rules apply to every customer, including members of the company's Cyber Verification Program, and the changelog describes no separate exemption for academic researchers.

## Why now

Anthropic links the change to the "accelerating mathematical capabilities" of advanced models and says the goal is to prevent "the advancement of methods to break widely used cryptography deployed in real-world systems". The update follows a week of news about AI and encryption. On 5 December OpenAI and Anthropic said in a joint statement that their researchers had independently found mathematical weaknesses in some encryption used on the internet, while stressing there was no immediate threat. Axios and the New York Times have reported that the US National Security Agency asked AI labs to pause this line of research.

Reuters, TechCrunch and Bloomberg all reported the policy change on the same day. On Hacker News and social media, reactions were mixed. Some researchers and digital rights campaigners argued that blocking defensive cryptography research moves in the wrong direction. Paul Grubbs of the University of Michigan published an essay arguing that restricting language models for cryptography research is a bad idea.

The move also lines up with Microsoft's call, published the same day, for laws that would put AI designed to break encryption off limits to private parties.

## Why it matters for your business

For most companies nothing changes in daily use. Building encryption into products, reviewing crypto code and fixing weak configurations stay allowed. Teams that work close to the line, such as security vendors, cryptography startups and university groups, should expect occasional refusals on Anthropic's top models and may need to plan around them or report false positives. More broadly, it is one of the first cases of an AI provider closing off a whole field of research in its terms of use, and other providers may follow.

Source: [Claude changelog](https://claude.com/changelog/cyber-safeguards-cryptanalysis), [TechCrunch](https://techcrunch.com/2026/12/08/anthropic-bans-use-of-claude-to-research-vulnerabilities-in-widely-used-encryption/), [Reuters](https://www.reuters.com/legal/litigation/anthropic-bars-claude-use-new-methods-break-encryption-2026-12-08/)
