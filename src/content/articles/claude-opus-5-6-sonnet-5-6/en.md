---
title: "Anthropic releases Claude Opus 5.6 and Sonnet 5.6 at unchanged token prices"
description: "The two models keep the prices of version 5.5. Anthropic reports higher coding and knowledge work scores, and sends some sensitive requests to older models."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Program code on a computer monitor"
coverCredit: "Photo: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-news, ai, anthropic, ai-models]
date: 2026-12-22 07:33
image: /articles/claude-opus-5-6-sonnet-5-6/share.jpg
---

Anthropic released two new AI models, Claude Opus 5.6 and Claude Sonnet 5.6, on December 21. Both cost the same per token as the 5.5 versions they follow. Paid Claude plans get both, while Sonnet 5.6 becomes the default model for free users of claude.ai. The performance figures below come from Anthropic's own announcement.

## Prices and availability

Opus 5.6 costs $4 per million input tokens and $20 per million output tokens. Sonnet 5.6 costs $2 and $10. Besides Anthropic's own platform, the models are offered on AWS, Google Cloud and Microsoft Foundry.

The same token price does not always mean the same bill. Anthropic says Sonnet 5.6 costs about 10 percent more by default in Claude Code, because it uses more tools. Developers should also note that thinking is always on in both models, and API requests that try to turn it off return an error.

## What the benchmarks show

On Terminal-Bench 4.1, which tests work in a command line, Anthropic lists 73.0 percent for Opus 5.6 and 67.9 percent for Sonnet 5.6. The same table gives OpenAI's GPT-6.3 Astra 67.3 percent and Google's Gemini 4 Neon 65.2 percent. On the coding test FrontierCode 2.0, Opus 5.6 reaches 57.6 percent and GPT-6.3 Astra 44.1 percent.

The new models do not lead everywhere. On AutomationBench 1.5, Gemini 4 Neon scores 71.0 percent, ahead of 63.0 percent for Opus 5.6 and 50.0 percent for Sonnet 5.6.

Anthropic also describes an audit of 540 pages of company documents, in which Sonnet 5.6 found 94 percent of the planted errors, compared with 65 percent for Sonnet 5.5. Customer reports in the announcement are mostly positive, but one tester notes that Opus 5.6 found more known vulnerabilities than its predecessor while also raising more false alarms.

## Limits on sensitive topics

Classifiers watch for risky requests in areas such as cybersecurity, biology and cryptanalysis. In several of these areas a flagged request goes to an older model and the user is told about it. Anthropic says the checks are triggered in under 0.5 percent of sessions for cybersecurity and biology, and in under 0.1 percent for cryptanalysis.

The company says it delayed the public release of Opus 5.6 to meet a higher safety bar in biology. It also says it has postponed its next major pretraining run by at least six weeks. External testers included the UK AI Security Institute and METR. A footnote states that they did not review the announcement or the system card, and do not necessarily agree with the claims.

## Why it matters for your business

If you already use Claude through the API, budget for a short test before switching. Compare the total cost of a typical task, not only the token price, and check whether your code turns thinking off. Vendor benchmarks are a starting point, so run the models on your own documents or code. Companies working in security, cryptography or life sciences should also test how often their legitimate requests are redirected.

Source: [Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
