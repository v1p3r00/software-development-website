---
title: "Codeberg members vote to ban projects made mostly of AI-generated code"
description: "The vote closed on 22 July with 358 for, 144 against and 14 abstentions."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Developers working on laptops at a hackathon"
coverCredit: "Photo: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-news, linux, open-source, ai]
date: 2026-07-24 01:15
---

Codeberg, a nonprofit code hosting platform for free and open source software, will no longer host projects that consist mostly of AI-generated code. OMG! Ubuntu reported on 23 July 2026 that the platform's members approved the change in a vote that closed on 22 July. The motion passed with 358 votes in favour, 144 against and 14 abstentions, on a turnout of roughly 50%.

## The new rule

An amendment to Codeberg's Terms of Use prohibits projects that "mostly consist of code written by" generative AI tools. A second motion, which also passed, commits Codeberg never to train AI models on the code or data that users host there.

The key word is "mostly". It is not a blanket ban on AI. A project driven by people that occasionally accepts a contribution written with the help of a large language model is not affected. Codeberg also does not plan a mass purge. Existing projects with an active community, or with a history from before the rise of LLMs, should not be deleted.

Projects at risk are repositories built by autonomous AI agents, projects whose use of resources is out of proportion to their number of contributors and projects whose code was never written by a person.

## Why Codeberg did it

The main reason is cost. Codeberg is run by a nonprofit association and funded by donations. According to OMG! Ubuntu, a few years ago an SSD cost the platform about €700, and now each one costs about €3,700. At the same time, "vibe-coded" projects, built largely by prompting AI tools, are using up CI/CD and storage budgets. Codeberg argued that simply sharing the output of prompts "does not make the world a better place."

## How enforcement might work

The details of enforcement are still open. OMG! Ubuntu did not report a specific effective date, nor how Codeberg will decide whether a project is "mostly" AI-generated. That will be the hardest part, because there is no reliable way to tell AI-written code from human-written code just by reading it. The platform will likely rely on signals such as resource use, commit patterns and reports.

## Part of a wider trend

Codeberg is not alone. In June 2026, Flathub, the main app store for Linux Flatpak packages, adopted its own policy on AI-generated code. Flathub's reason was the workload of its volunteer reviewers rather than hosting costs. Both cases show how open source infrastructure, often run by volunteers on tight budgets, is starting to push back against the volume of AI-generated software.

Codeberg is based in Germany and runs on Forgejo, a free software forge. It has grown as an alternative to GitHub for developers who prefer a community-run service.

Also reported by [It's FOSS](https://itsfoss.com/news/codeberg-bans-ai-contributions/).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/codeberg-bans-ai-generated-code), 23 July 2026
