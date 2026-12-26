---
title: "Open-source maintainers have fixed more than 21,000 issues found by Anthropic's AI scanner"
description: "A quarter of about 85,000 reports have been resolved since October. The median fix took 6.6 days, but curl's creator says most of the findings were not security bugs."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Close-up of an electronic circuit board"
coverCredit: "Photo: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-news, security, open-source]
date: 2026-12-26 07:39
image: /articles/anthropic-oss-scanner-21000-fixes/share.jpg
---

Maintainers of open-source software have fixed 21,337 issues reported by Anthropic's OSS Scanner since the service launched in October. The AI company published the figures this week. By December 15 it had sent 85,077 reports, so about a quarter have been dealt with.

## How the scanner works

OSS Scanner is free, and projects have to sign up for it. An AI model goes through the code of enrolled projects at regular intervals, then sends the maintainers a report and often a proposed fix. According to SecurityWeek, nobody at Anthropic checks these findings by hand before they are sent.

SecurityWeek writes that nearly 600 projects had enrolled by mid-December. The Hacker News puts the number of projects that have enrolled or asked to enroll at more than 1,800.

Not every report describes a vulnerability. The total also includes ordinary bugs and suggestions for making code safer.

## The numbers

- **Critical or high severity:** 12,253 reports, of which 4,378 are fixed, or 36 percent
- **Median time to a fix:** 6.6 days overall, 4.7 days for the most serious findings
- **Test on the same code:** the December version found 734 vulnerabilities, the original one 369
- **External check:** of 100 recent serious findings, experts judged that 99 qualified for coordinated disclosure, and the remaining one was a real flaw that was already public

Anthropic also compared the quality of fixes. It says 85 percent of the accepted patches written by its Claude model solved the problem without causing a new one, compared with 62 percent of the fixes written by maintainers. This is the company's own analysis of its own product, and Anthropic acknowledges that developers may prefer to write the fixes for hard problems themselves.

The results are not fully repeatable. According to Anthropic, two runs of the same version on the same code can differ by about 11 percent.

## Criticism from curl

Daniel Stenberg, creator of the widely used data transfer tool curl, described a less favourable experience in November. The curl maintainers recognized only 5 of 45 reported potential vulnerabilities as security issues. Most of the findings were ordinary bugs, and Anthropic itself had rated nearly all of them as low severity.

Stenberg also wrote that one of the AI's recommendations would have created the very vulnerability it was supposed to prevent.

## Some of the flaws are already being attacked

The scanner also found two vulnerabilities in the Drupal content management system, CVE-2026-132165 and CVE-2026-154269. According to SecurityWeek, attackers have since targeted both. Finding a flaw is therefore only half of the work. The fix also has to reach the websites that use the software.

Anthropic plans to let projects filter out less serious findings and pause scanning while they work through a backlog. Reports will also be available through GitHub's private security advisories, and maintainers will be able to get warnings about flaws in the components they depend on.

## Why it matters for your business

Your website or application almost certainly contains open-source components. If flaws are found faster, updates will also come more often, and public fixes show attackers where to look.

Make a list of the components you use and decide who is responsible for updating them. Critical updates should be installed within days, after a quick test and a backup. If your website runs on Drupal, check now that both of the vulnerabilities mentioned above are fixed. If you use an AI scanner on your own code, let a developer review each proposed fix before it goes live.

Sources: [SecurityWeek](https://www.securityweek.com/open-source-projects-fix-21000-issues-reported-by-anthropics-ai-scanner/), [The Hacker News](https://thehackernews.com/2026/12/anthropic-says-open-source-maintainers.html)
