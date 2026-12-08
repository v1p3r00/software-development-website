---
title: "Anthropic replaced Git after AI coding flooded its codebase"
description: "Daily code changes reached 30,401 in one day, so Anthropic built a replacement called Scion with Claude's help."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Split ergonomic keyboard used for programming"
coverCredit: "Photo: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [ai-news, developer-tools]
date: 2026-12-12 10:00
---

Anthropic has replaced Git, the version control system used by almost every software team, with its own system called Scion. The reason is the sheer volume of code that its AI model Claude now writes. Business Insider reported the story on 6 December, based on an engineering post that Anthropic published in October.

## Too many changes for Git

In May 2026, Anthropic merged around 2,500 code changes a day on average. By September it was merging more than 30,000 a day, with a peak of 30,401 on 9 September, according to Business Insider. The main code history had grown to almost 100 GB, a compressed working copy to more than 25 GB, and the company's automated test systems were checking out code on the order of 25 million times a day.

Engineers tried the usual tricks to make Git cope, such as partial and shallow copies of the repository and hundreds of mirror servers. Each helped for a while, but the mirrors eventually outgrew their disks.

## How Scion works

Scion works differently from Git. Instead of copying the whole repository to every machine, clients stay online and fetch only the files they need, while servers do the heavy work. Requests pass through a local daemon, a regional cache and a central server, and each layer has a cache hit rate above 99%, according to Anthropic. Alongside Scion, the team built a code review tool called Antique.

## Built with Claude

A team of seven built Scion and Antique and fully moved the codebase off Git in five months. Claude wrote much of the code. The engineers set the design and reviewed the intent of each change. Anthropic writes that its engineers "would now rate Claude as better at writing code than them".

## The results

According to Anthropic, Scion's infrastructure is about 200 times smaller in CPU and memory use than the old Git mirror setup. Checking out code takes seconds instead of minutes, and the test systems use 25% less CPU.

## Not for everyone

Anthropic stresses that "Scion is by no means a suitable replacement for git for general use". It is built for a single huge codebase changed by thousands of AI agents a day. Still, the case shows how AI coding at scale is starting to break tools that developers have relied on for two decades.

Also reported by [Anthropic Engineering](https://www.anthropic.com/engineering/redesigning-source-control) and [Digital Today](https://www.digitaltoday.co.kr/en/view/135614/anthropic-replaces-git-development-system-after-5-months-as-ai-coding-surges).

Source: [Business Insider](https://www.businessinsider.com/anthropic-claude-ai-coding-git-scion-2026-12), 6 December 2026
