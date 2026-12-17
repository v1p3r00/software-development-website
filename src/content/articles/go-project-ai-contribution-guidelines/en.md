---
title: "Go project sets rules for AI-assisted contributions"
description: "The Go team says LLM-driven patches tripled while only about 30% land. New rules demand self-review, human accountability and no AI co-authors."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Classic IBM Model M mechanical keyboard"
coverCredit: "Photo: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-news, open-source, programming]
date: 2026-12-17 07:29
image: /articles/go-project-ai-contribution-guidelines/share.jpg
---

The team behind the Go programming language published a policy on Monday, 14 December, that sets out what it expects from people who use large language models to contribute code, documentation or bug reports. The post, titled [Go Contributions in the LLM Era](https://go.dev/blog/llm-era), puts the responsibility for every change on a human contributor and allows maintainers to close submissions that fall short without reviewing them.

## Why the Go team acted

According to the Go blog, LLM-generated contributions have added to the workload of the project's maintainers. Casual contributions have tripled, while their landing rate, the share that is eventually merged, has halved to about 30%. Maintainers have to read, test and answer every change, so a flood of low-quality patches takes time away from real work.

The post sums up the principle in one sentence: "Accountability for contributions to Go rests with people, not AI or other tools." It also says that if a contributor has not reviewed their own work, "it is unacceptable and unprofessional to expect a maintainer to spend their scarce time on it."

## What contributors must do

The rules apply to code, commit messages, documentation and bug reports. Phoronix, which reported on the policy on Tuesday, summarised the main points, and the Go post lists them as follows:

- Contributors must self-review everything before they ask for a review, including curating any material an LLM produced.
- Code and documentation must match Go's existing standards and style.
- Contributors must be able to explain every changed line, or discuss an issue in detail.
- AI tools must not be listed as co-authors. Only humans can accept accountability and sign the Contributor License Agreement.
- Bug reports and fixes must explain why they matter, including the real-world impact. Not every issue deserves a fix.
- Change list (CL) descriptions should start with a short summary, preferably written by hand.
- Rough drafts must be clearly marked, for example as "WIP" or an "unreviewed LLM draft", or framed as questions.

## Enforcement and next steps

Maintainers may close contributions that break the rules without review. Users who repeatedly violate the policy may be banned from contributing. The Go team says it is also exploring an AGENTS.md file that explains its expectations directly to coding agents, and a self-attestation step for new contributors. The policy may change as the tools evolve. "Judgment is more critical than ever," the post says.

Go joins a growing list of open-source projects that have written down rules for AI-assisted work this year. The approaches differ: some projects ban generated code entirely, while Go allows it as long as a person stands behind it.

## Why it matters for your business

- If your developers contribute to Go or depend on upstream fixes, make sure they know the rules. A patch closed without review costs your team time and goodwill.
- The Go policy is a usable template for internal rules: the human who submits a change owns it, must understand every line, and must explain why it matters.
- Marking drafts as unreviewed LLM output is a cheap habit that helps reviewers prioritise inside a company too.
- Watch the AGENTS.md idea. Files that tell agents how a repository works are becoming common, and teams should review them like code.

Source: [The Go Blog](https://go.dev/blog/llm-era), [Phoronix](https://www.phoronix.com/news/Go-Guidelines-For-Ai-LLMs)
