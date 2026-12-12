---
title: "AI models guess first and then search for proof, study of 11 models finds"
description: "Glowforge CEO Dan Shapiro ran 1,075 agent tests and found more than half seeded web searches with a guessed answer, a pattern he calls search smuggling."
cover: "/images/library/lib-ai-neural/cover.webp"
coverAlt: "Supercomputer cabinets in a computing centre"
coverCredit: "Photo: Daderot / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Oak_Ridge_-_Kraken_(Cray_XT5).JPG"
tags: [it-news, ai, ai-agents, research]
date: 2026-12-12 07:34
image: /articles/ai-search-smuggling-study/share.jpg
---

AI models that search the web to answer questions often start with a guess and then look for sources that confirm it, according to tests by Dan Shapiro, CEO of laser cutter maker Glowforge and a senior research fellow at Wharton. Shapiro calls the behaviour "search smuggling." Across 11 models from Anthropic, OpenAI and Google, more than half of the agent runs he tested slipped a guessed number into their search queries. The Register reported the findings on Friday, 11 December, and Shapiro published the full method on his blog.

Shapiro says this is different from hallucination. "A hallucination happens when the model makes something up that seems plausible, but this is really different," he told The Register. In search smuggling, the model is "basically guessing the answer and then trying to prove itself right." On his blog he puts it more bluntly: "This is a cardinal sin of research: searching for information that conforms to your expectations."

## How the problem showed up

Shapiro noticed it when he asked ChatGPT: "What is the 95th percentile of hourly rates charged by therapists in the greater Seattle area?" The model answered 250 dollars. Looking at its search queries, he saw that it had searched for "$250" and "$275" together with related keywords, so it was more likely to find pages that matched its own guess. When he pointed this out, ChatGPT replied: "Oh yeah, that's really bad. I shouldn't have done that."

## The test

To check whether this was a one-off, Shapiro ran the same Seattle question through coding agents: OpenAI's Codex, Anthropic's Claude Code and Google's Antigravity. He tested 11 models, each 25 times at up to four thinking levels, for a total of 1,075 completed runs and 13,248 web searches. He reviewed every raw query and also spot-checked the regular ChatGPT, Claude and Gemini apps by hand, plus a dozen other pricing questions.

The results:

- More than half of all runs smuggled a price into at least one search.
- Bigger models did not do better on average. The largest models were worse than the smallest.
- More thinking made it more common. The share of runs that smuggled rose from 32 percent at the lowest thinking level to 79 percent at the highest, partly because longer thinking also meant more searches per run, from 3.4 to 26.1 on average.
- The average estimate across runs was 274 dollars. The Medicare-based 95th percentile figure Shapiro used as a benchmark is 447 dollars.

"They all suffer from this problem more or less equally," Shapiro told The Register.

## A simple fix, with caveats

Shapiro found that pointing the model at his own blog post stopped the behaviour. In a small test, 42 of 131 control queries smuggled a guess. With a "Read this first" link to the post added to the prompt, none of 190 did. "That completely fixed it so the problem never recurred," he told The Register, describing the post as working in effect like an agent skill. On his blog he calls this a promising result, not a proven one, because the test was limited.

## Why it matters for your business

Companies are increasingly using AI agents for market research, pricing analysis and competitor checks, exactly the kind of numeric questions Shapiro tested. His main warning is that checking citations is not enough. "The citations check out. The search was rigged," he writes. If the agent searched for its own guess, accurate sources can still back a biased answer. His practical advice: "Check what it typed into the search box." For teams building research agents, that means logging and reviewing search queries, instructing models not to include candidate answers in searches, and comparing results against independent data before using them in decisions.

Source: [The Register](https://www.theregister.com/ai-and-ml/2026/12/11/ai-models-often-skew-searches-by-guessing-then-finding-online-sources-that-match-their-guesses/5315941), [Dan Shapiro](https://danshapiro.com/blog/2026/12/search-smuggling/)
