---
title: "Two Linux TCP/IP use-after-free bugs let a low-privilege user gain root without user namespaces"
description: "CVE-2026-143204 and CVE-2026-143466 in the kernel's socket code allow local privilege escalation. Fixes are upstream and Debian has patched, while Red Hat disputes severity."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Stickers and pins about Linux and free software on a table"
coverCredit: "Photo: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-news, linux, linux-kernel, security]
date: 2026-12-12 07:20
image: /articles/linux-tcp-ip-bugs-root/share.jpg
---

Two vulnerabilities in the Linux kernel's TCP/IP socket code allow an ordinary local user to gain root privileges, and unlike many recent kernel exploits they do not rely on user namespaces. Researcher Hyunwoo Kim reported the bugs, which are tracked as CVE-2026-143204 and CVE-2026-143466 and rated 7.8 on the CVSS scale. Fixes have landed in the main kernel branches, and details were posted to the oss-security mailing list on Wednesday, 9 December. The Hacker News reported on the findings on 10 December.

Both are use-after-free bugs. A socket keeps state from an earlier role or address family, and later activity can then reach memory that has already been freed. By shaping what ends up in that freed memory, an attacker can escalate from a normal account to root.

## "Use-After-Rebirth"

Kim calls the research "Use-After-Rebirth" and describes seven findings in total, each with its own exploit. Only two have CVE identifiers so far. "These two patches address most of the vulnerabilities in this bug class, though some remain," Kim wrote. The remaining issues have not been described publicly.

The networking code involved dates back to kernel 2.6.12 from 2005, although the individual defects were introduced at different times.

What makes the bugs notable for defenders is the missing namespace requirement. Many distributions and hardened systems restrict unprivileged user namespaces precisely because so many kernel exploits depend on them. That mitigation does not help here.

## Exploit claims

A public exploit targets Ubuntu 26.04 running kernel 7.0.0-30-generic and reportedly gives a root shell from a normal account. Kim also claims a container escape but has not named the runtime, host or settings it needs. These results have not been reproduced independently.

According to The Hacker News, CVE-2026-143204 also gave an ordinary app root access on a Samsung Galaxy S26 Ultra running One UI 9.5 beta firmware. Kim is withholding the Android exploit until Galaxy devices are fixed and has published only its hash.

There was no public evidence of exploitation in the wild when the bugs were disclosed.

## Patches and a severity dispute

Debian has shipped fixed packages, version 6.1.194-1 for Debian 12 and 6.12.121-1 for Debian 13. Ubuntu's tracker still listed both flaws as unresolved when The Hacker News published its report. Users on the 5.10 and 5.15 long-term kernel branches, which were retired last week, need to move to a supported branch or a vendor kernel that carries the backport.

The second fix also removes the old IPV6_ADDRFORM socket option. Kernel developers say current dual-stack software does not need it. Kernel records also note a recent rise in automated and AI-driven bug reports in this area of the code, which partly explains why maintainers chose to remove or block old behavior rather than patch around it.

Red Hat disagrees on severity. It rates both bugs as Moderate and describes the impact as denial of service, saying neither grants higher privileges. Its own pages, however, show a preliminary CVSS 7.8 vector with high confidentiality and integrity impact, which does not match that label.

## Why it matters for your business

Local privilege escalation bugs matter most where untrusted code or many users share one kernel. The priority list is multi-user servers, container hosts, Kubernetes nodes and CI runners that build code from pull requests. On those systems, one compromised account or malicious build job could become full control of the machine.

Check your distribution's security tracker for both CVEs and schedule kernel updates and reboots. Do not count on namespace restrictions as a workaround, because the exploits do not need them. If you still run 5.10 or 5.15 kernels, plan the move to a supported branch now.

Source: [The Hacker News](https://thehackernews.com/2026/12/two-new-linux-tcpip-bugs-give-low.html), [Use-After-Rebirth write-up](https://github.com/V4bel/UAR), [Debian security tracker](https://security-tracker.debian.org/tracker/CVE-2026-143466)
