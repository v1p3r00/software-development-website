---
title: "Researchers claim abandoned names in AI agent skills, see 200,000 downloads in 48 hours"
description: "Bloom Security registered package names that AI agent skills still point to. Agents at Fortune 500 firms fetched the placeholders over 200,000 times."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Network cables plugged into a switch"
coverCredit: "Photo: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-news, security, ai, supply-chain]
date: 2026-12-18 07:18
image: /articles/ai-agent-skills-abandoned-packages/share.jpg
---

Security firm Bloom Security has shown that AI coding agents will download packages from whoever owns a name that a skill file points to, even when the original project is long gone. In an experiment described in a report shared with The Hacker News and published on 17 December 2026, the researchers registered unclaimed package names referenced by existing agent skills and published harmless placeholder packages under them. Agents at several enterprises, including Fortune 500 companies, pulled those packages more than 200,000 times in the first 48 hours.

## What skill rotsquatting is

Agent skills are reusable bundles of natural-language instructions, scripts and context that tell an AI agent how to do a task. A skill can tell the agent to install a package, clone a repository or fetch a document. Bloom calls the attack "skill rotsquatting". When a referenced project is deleted, a repository is renamed or a domain expires, the skill keeps pointing at a name nobody owns. An attacker can register that name and the agent will follow the attacker's content.

According to the report, this needs no compromised repository, no edited instructions and no human interaction. Because skills are treated as trusted instructions, their commands run with the agent's permissions, which can mean access to source code, credentials and the developer's machine.

"A rotted reference on its own produces broken instructions," Bloom writes. "So a dangling reference in a skill is not a typo in documentation." The researchers also point out that agents make the problem worse: "When an install fails, a capable agent retries, tries a close variant of the name, or searches the registry."

## How big the problem is

Bloom analysed five public skill marketplaces and aggregators, including LobeHub, skills.sh and agentskill.sh. It found 3,749 dangling references across 3,526 skills. Of the referenced names, 2,692 were free for anyone to register, and 5,183 skills used them. A single deleted GitHub account was the target of 337 skills.

The issue also reaches popular code. Registerable names appeared in 56 GitHub repositories with more than 1,000 stars and in 11 with more than 10,000 stars. Across marketplaces and GitHub combined, Bloom counted 10,185 skills with a rotted reference and 5,377 distinct names. Aggregators that mirror skills spread the bad references further.

## A familiar pattern with weaker safeguards

The technique sits next to other AI-era supply chain attacks such as slopsquatting and HalluSquatting, where attackers register package names that language models invent, and phantom squatting, described by Palo Alto Networks' Unit 42. The Hacker News also mentions the Montana Empire phishing kits, which used domains hallucinated by LLMs.

Bloom notes that package registries like PyPI and npm have lockfiles, integrity hashes and namespace protections. Skill registries, the researchers say, lack similar controls.

## Why it matters for your business

- Treat agent skills as code. Review them before use and keep an inventory of which skills your developers and agents load.
- Pin exact package versions, repositories or commits in skills, as Bloom recommends.
- Keep internal skills in internal repositories, and do not reference internal packages, registries or domains before they are public. If that cannot be avoided, name the required registry explicitly.
- Before publishing a skill, run every command in it on a clean machine.
- When you rename or move a repository, search for skills that still point to the old name, including copies in other collections.
- Limit what agents can do on developer machines. A skill runs with the agent's permissions.

## What comes next

Bloom used harmless placeholders, but the download numbers show that a real attacker could have reached production developer environments the same way. Until skill marketplaces add integrity checks and name protection, the burden falls on skill authors and on the companies that let agents install software.

Source: [The Hacker News](https://thehackernews.com/2026/12/ai-agents-at-fortune-500-firms-download.html)
