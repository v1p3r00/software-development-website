---
title: "Websites can track activity by timing your SSD"
description: "The FROST technique reads SSD timing through the browser's OPFS storage."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "CCTV cameras on the edge of a roof"
coverCredit: "Photo: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-news, security, privacy, web]
date: 2026-05-29 14:15
---

Researchers at Graz University of Technology have shown that a website can work out what else a visitor is doing on their computer by timing the SSD. Help Net Security reported on 29 May 2026 on the technique, called FROST, short for "Fingerprinting Remotely using OPFS-based SSD Timing."

## How the attack works

FROST is a side-channel attack. It does not read any files. Instead it measures tiny timing differences caused by contention on the SSD, which occurs when several programs compete for the same drive at the same time. When another application or website is busy reading and writing, the attacker's own disk operations slow down in a recognisable pattern.

The attack runs as JavaScript in the browser. It uses the Origin Private File System (OPFS), a browser feature that gives each website its own fast local storage. Visiting a page with the attack code is enough. No malware, browser extension, extra permissions or installation are needed.

## What it can reveal

In the paper, the team of Hannes Weissteiner, Tobias Weiser, Roland Czerny, Sudheendra Raghav Neela, Fabian Rauscher and Daniel Gruss from TU Graz, together with Jonas Juffinger of Liebherr-Transportation Systems, report concrete results. In a closed-world test with the 50 most popular websites, FROST identified which site was open in another browser with an F1 score of 88.95 percent. It recognised ten pre-installed macOS applications with an F1 score of 95.83 percent. Each measurement lasted 10 seconds.

The researchers also built a covert channel through SSD contention, letting two programs exchange data without a direct connection. It reached about 662 bits per second on Linux and up to 892 bits per second on macOS. In the tests the attacking page ran in Chrome, and it could also detect activity in Safari.

## Limits

The attack has clear limits. It only sees activity on the same SSD, it gives no direct access to files, and it does not break the browser sandbox. Longer measurements need a large OPFS file, which a user might notice in the storage used by a site. Chrome and Safari allow OPFS files up to 60 percent of disk space, Firefox up to 10 percent or 10 GB per site.

## How browser makers responded

The team reported FROST to Google, Mozilla and Apple. The Chromium project does not consider fingerprinting a security vulnerability. Apple called it out of scope but may add mitigations later, and Mozilla acknowledged the report without mitigations at the time of publication.

The paper suggests several defences: capping OPFS storage for sites without a persistent storage permission, tracking large writes and warning users, restricting high-resolution timers when OPFS is in use, or requiring explicit permission for OPFS, which would hurt usability. As the authors note about the web's growing access to hardware, "this shift also introduces new security and privacy challenges."

Also reported by: [TU Graz paper (PDF)](https://hannesweissteiner.com/pdfs/frost.pdf)

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/05/29/website-tracking-ssd-activity-research/), 29 May 2026
