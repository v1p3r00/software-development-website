---
title: "Attackers ran code in Gemini CLI, Genesis and tRPC builds through pull requests nobody merged"
description: "Two waves of pull requests ran attacker scripts in the build systems of open-source projects. At Gemini CLI a job with an API key was reached."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Developers working on laptops at a hackathon"
coverCredit: "Photo: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-news, security, programming, open-source]
date: 2026-12-22 07:32
image: /articles/gemini-cli-unmerged-pull-requests/share.jpg
---

Attackers ran their own code in the build systems of Gemini CLI, Genesis, tRPC and other open-source projects by opening pull requests that nobody accepted. The Hacker News described two waves on December 21, based on reconstructions by the security companies SafeDep and StepSecurity. No stolen secret has been confirmed so far.

## Twenty requests in a day

In the first wave, an account called massimotest2028 opened 20 pull requests against 11 repositories between the evening of Friday, December 18, and the evening of Saturday, December 19. It closed all of them itself, most within a minute. Each looked like a routine fix but changed one build or install command, so the project's automation ran the attacker's script.

The code ran in 9 of the 11 repositories. At Gemini CLI and Genesis it reached GitHub Actions jobs that had access to secrets. At Supabase, Excalidraw, tRPC, Material UI, Chakra UI, nodejs.org and Strapi's documentation it ran in preview builds on Vercel or Netlify.

A second account, nespresso2020, repeated the method a day later with 14 pull requests against 11 projects in three hours. Genesis, tRPC and Chakra UI were targeted both times. Who runs the accounts is unknown, and no link between them has been established.

## What the scripts reached

At Gemini CLI, a second workflow took the attacker's code and ran it with the project's GEMINI_API_KEY. The script uploaded an encrypted file that only the attacker can open. A researcher has asked the maintainers to treat the key as compromised.

At Genesis, the script ran while a private plugin repository was available next to it. It collected the file list, recent commits and configuration, and uploaded an encrypted package of 11.7 MB. Researchers call this "the most serious result of the day, but it is not a confirmed leak."

The nodejs.org team checked its preview environment and found only public values there. Team member Matt Cowley wrote: "No secrets were exposed as a result of this attempted attack." Most other projects have not commented publicly.

## Where the protection worked

GitHub has blocked a risky trigger called pull_request_target by default in public repositories since December 2. Two attempts in the first wave relied on it and never started. The attackers used other routes instead, such as chained workflows, build commands run by preview services and install scripts.

Settings on the hosting side also made a difference. Vercel never started a build for svelte.dev, because the project had protection against outside forks turned on. Netlify has held previews from outsiders by default since November 16, but projects that chose weaker settings earlier kept them.

## Why it matters for your business

If your website or application is built automatically from a repository, the build system probably holds passwords and API keys. In a public repository, a stranger's proposal may be enough to start it. Ask your developer to check three things:

- Builds started from outside forks get no secrets, or wait for a person's approval.
- Vercel's Git Fork Protection is on, and Netlify's setting for untrusted deploys has been reviewed.
- Preview environments use separate test keys with few permissions.

If your project was among the targets, replace every key the build could read and delete the files and caches those runs created.

Source: [The Hacker News](https://thehackernews.com/2026/12/attackers-run-malicious-code-in-gemini.html)
