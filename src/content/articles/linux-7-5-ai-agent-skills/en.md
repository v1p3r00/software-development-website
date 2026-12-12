---
title: "AI agent skills for kernel development submitted for Linux 7.5"
description: "Sasha Levin has asked Linus Torvalds to merge a new agents/ directory with five skills that help AI coding assistants with Fixes tags, stable backports and KUnit tests."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, linux-kernel, ai]
date: 2026-12-12 07:37
image: /articles/linux-7-5-ai-agent-skills/share.jpg
---

NVIDIA engineer and longtime kernel developer Sasha Levin has sent Linus Torvalds a pull request that would add AI agent skills to the Linux kernel source tree in version 7.5. The request, sent on Friday, 11 December, proposes a new top-level `agents/` directory with five skills that give AI coding assistants guidance on common kernel development tasks. Phoronix, which reported the submission, says the decision will fall to Torvalds once the Linux 7.5 merge window opens at the end of the month. Torvalds had asked maintainers to send their pull requests early this cycle because of the holidays.

The pull request describes its purpose in one line: "Add agents/ as a home for skills for coding assistants."

## What the five skills do

The skills follow the Agent Skills format, with one directory per skill and a `SKILL.md` file as the entry point. Each one points to the kernel's existing process documentation and adds only what assistants tend to get wrong. According to Phoronix, the set includes:

- **find-fixes** determines the `Fixes:` tag for a bug fix. If the origin of the bug cannot be established, it returns no tag.
- **stable-tag** decides whether a fix should go to the stable kernels and which releases it should reach.
- **find-siblings** searches the tree for the same bug elsewhere, using Coccinelle when it is available, and reports the locations.
- **commit-message** writes or reviews commit messages, cover letters and pull request text, and keeps them short.
- **writing-kunit-tests**, written by ext4 maintainer Ted Ts'o, helps design, write, verify and review KUnit tests.

The first four are wired into the bug-fix procedure described in the kernel's `coding-assistants.rst` document. They are read-only by design. In the words of the pull request, they "do not change files, create commits or tags, or send mail."

## Where the idea came from

The proposal has been in discussion since the autumn. It's FOSS reported in October that Levin, who co-maintains the stable and long-term support kernel trees, had posted a two-patch series to the workflows and ksummit mailing lists. That first version added the `agents/` directory, a MAINTAINERS entry and only the find-fixes skill.

The trigger was a practical problem in stable kernel work. According to It's FOSS, Ted Ts'o raised the issue of incorrect `Fixes:` tags after a conversation with Hannes Reinecke, who estimated that 15 to 20 percent of those tags are wrong. Bad tags matter because the stable team relies on them to decide which fixes to backport to older kernels. An assistant that checks Git history before proposing a tag, and refuses to guess when the evidence is missing, addresses that directly.

## The directory debate

Not everyone likes the layout. Some kernel developers object to adding a new top-level directory and argue that the files belong under `Documentation/`. Levin has acknowledged the point, noting that the agent skills are written in Markdown with a structure that differs from conventional kernel documentation, which is mostly reStructuredText. Greg Kroah-Hartman raised a separate question in October about tools ignoring the kernel's guidance because there is no `AGENTS.md` file, which Levin said would be handled in a different patch.

Phoronix's Michael Larabel expects the skills to be merged, given Torvalds's interest in AI tooling, but that is a prediction and not a decision.

## Why it matters for your business

For companies that contribute to the kernel or maintain their own kernel forks, this is a signal that AI-assisted patch work is moving from individual habit to project-sanctioned process. If the skills land, assistants used by your engineers will have an official reference for how the kernel wants Fixes tags, stable tags and commit messages handled, which could cut review back-and-forth. The read-only design is also a model worth copying internally: let agents investigate and propose, and keep commits and emails in human hands. Teams writing their own agent skills for in-house codebases can use the kernel's set as a concrete, well-scrutinised template once the 7.5 merge window closes.

Source: [Phoronix](https://www.phoronix.com/news/AI-Agent-Skills-For-Linux-7.5), [It's FOSS](https://itsfoss.com/news/linux-ai-agent-skills-directory-proposal/)
