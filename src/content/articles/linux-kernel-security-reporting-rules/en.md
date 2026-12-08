---
title: "Linux kernel rewrites its rules for reporting security bugs"
description: "Linus Torvalds merged Willy Tarreau's update, which also says how fixes for AI-found bugs are handled in public."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Volunteer repairing a computer at a Linux Day event"
coverCredit: "Photo: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-news, linux, security, kernel]
date: 2026-11-30 13:15
---

The Linux kernel has rewritten its guide for reporting security bugs, with new rules for how bugs found with AI tools should be handled. Willy Tarreau prepared the update, and Linus Torvalds merged it ahead of Linux 7.4-rc5. Anamarija Pogorelec reported on the changes for Help Net Security on 30 November 2026.

## Why a rewrite

Tarreau explained that earlier revisions had left "certain topics being discussed in a somewhat inconsistent way at different places in the document." The revised security-bugs.rst now brings together where to send reports, when to follow up and how AI-found bugs are treated.

## What counts as a security bug

The private security list is meant for urgent bugs that are easy to exploit, give attackers capabilities they should not have on a correctly configured production system, and threaten many users. Borderline cases can still be reported privately, because the team "would rather triage a borderline report than miss a real vulnerability." Bugs in files that have not been touched for more than a year and are handled by a single maintainer do not need a private report.

## Bugs found with AI

The biggest change concerns bugs found with AI tools. The guide notes that such bugs "systematically surface simultaneously across multiple researchers, often on the same day." Keeping them private would protect nobody, so fixes and descriptions go through the normal public patch process, with exploit details left out of the commit message. The report and reproducer go privately to the maintainers, with a reference to the public patch. Reporters who follow this process "will never be blamed for it."

AI-assisted reports get extra scrutiny. If no working reproducer can be produced, the guide says the report's validity "should be seriously questioned."

## What a report must contain

Reports must name the affected versions by exact version or commit ID, and include a reproducer and what triggers the bug. "Latest mainline" alone is not enough. Reports go to the responsible maintainers. The security team is copied on a first report, on revised versions, or when two or fewer maintainers receive it, and it should never be copied on public mailing lists.

Reports must be plain-text email. Archives, binaries and PDFs are not accepted. First-time reporters should send one report and wait for confirmation that the format is right. An unanswered report can be resent after a week with the security team copied, and requests left unanswered for seven days will most likely be dropped. Once an issue is confirmed, reporters can ask the kernel CVE team for a CVE ID, which is optional.

The changes reflect how much AI tools have increased the volume of kernel bug reports, and how maintainers are trying to keep that flow manageable.

Also reported by [kernel.org](https://git.kernel.org/pub/scm/linux/kernel/git/torvalds/linux.git/tree/Documentation/process/security-bugs.rst?id=a30be8b2de97d6430a91246d7d72e36a3696c2fd).

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/11/30/linux-kernels-security-bug-reporting-guide/), 30 November 2026
