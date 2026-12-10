---
title: "Linux kernel security fixes rose 500% in 2026 as the project issued over 2,300 CVEs in two weeks"
description: "Greg Kroah-Hartman says kernel security fixes are up 500% this year. Over two weeks the kernel CVE team published more than 2,300 notices, including a TCP port hijack bug."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Volunteer repairing a computer at a Linux Day event"
coverCredit: "Photo: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-news, linux, security]
date: 2026-12-10 07:44
---

The number of security fixes going into the Linux kernel rose by 500% in 2026, according to figures shared by Greg Kroah-Hartman, who maintains the stable kernel series. He posted the statistics on social.kernel.org ahead of a keynote at Open Source Summit Japan in Tokyo titled "Linux in the Land of LLMs," Phoronix reported on 8 December. At the same time the kernel's CVE team has been publishing notices at a record pace: more than 2,300 between 24 November and 7 December, according to The Hacker News.

## A rough year for maintainers

Kroah-Hartman's numbers cover the whole kernel workflow. Security fixes are up 500% for the year, bug fixes are up 200% and the number of accepted changes is up 40%. He called 2026 a "rough year" for kernel maintainers and said they are "being stressed" by the amount of incoming work.

The title of his talk points at one reason. Large language models have become common tools for finding bugs and writing patches, and the kernel is one of the most heavily examined codebases in the world. Phoronix linked the increase to this wider AI activity around kernel development, but the figures do not say how many fixes came from AI tools.

## 2,300 CVE notices in two weeks

The CVE surge shows the same pressure from another angle. The Hacker News counted 2,310 messages on the kernel's public announcement list in the two weeks to 7 December: 2,306 new CVE IDs and four rejections of earlier ones. That is 4.4 times the 521 messages of the previous two weeks. About 97% of them landed on just three days: 30 November, 3 December and 7 December.

The publication cautions against reading this as a jump in attacks. The kernel's CVE team assigns an ID automatically once a fix reaches a stable tree, an approach the team's own documentation calls "overly cautious." Two entries in the batch credit AI tools, including one found by Anthropic using Claude and validated by Ada Logics, but The Hacker News said these do not explain the size of the batch.

## A TCP port hijack from 2017

One of the more practical bugs in the batch is CVE-2026-143532. It lets an unprivileged local user take over a TCP port on which another user's service is listening, so that new connections meant for that service reach the attacker instead. The flaw dates back to kernel 4.11 from April 2017, when a cache was added to speed up repeated port binding. The cache did not compare settings such as the bound network device and the IPv6-only option, so a conflicting socket could slip past the check that normally prevents one user from binding over another's port.

The case demonstrated by researcher Juan Agustin Niccolini involves a service listening on all IPv4 addresses without also listening on IPv6. The attacker only needs to run code on the same machine and in the same network namespace. Niccolini found the bug on 6 November, the fix reached mainline on 22 November, and it is included in kernels 6.1.194, 6.6.164, 6.12.121, 6.18.67 and 7.3.8. No attacks using it have been reported.

Other notable entries include CVE-2026-139219, a use-after-free in packet buffers rated 7.8, and CVE-2026-143136, a remote memory bug in Generic Receive Offload handling rated 8.1, for which no fixed upstream release is listed in the 6.1 and 6.6 series.

## Why it matters for your business

For companies running Linux servers, the flood of CVEs makes it impractical to judge each kernel bug one by one. The Hacker News put the advice plainly: "The only complete remedy is updating."

A few points to check:

- Make sure servers run a supported long-term branch. kernel.org currently lists 6.1, 6.6, 6.12 and 6.18. The 5.10 and 5.15 series have reached their final upstream releases.
- On shared multi-user systems, the port hijack bug is a reason to update promptly. Restricting unprivileged port binding can serve as a temporary measure but needs testing.
- Vulnerability scanners will report far more kernel CVEs than before. Plan patch windows around regular kernel updates instead of individual CVE IDs.

With LLM-assisted bug hunting still growing, Kroah-Hartman's figures suggest the workload for maintainers and for the people who patch servers is unlikely to fall in 2027.

Source: [Phoronix](https://www.phoronix.com/news/Linux-500p-Security-Fixes), [The Hacker News](https://thehackernews.com/2026/12/linux-issues-2300-cve-notices-in-2.html)
