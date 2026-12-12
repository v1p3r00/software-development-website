---
title: "Red Hat and IBM say AI-driven Lightwell project has found more than 1,000 new vulnerabilities"
description: "Red Hat and IBM report over 1,000 previously unknown flaws found and fixed in widely used Java packages through Lightwell, up from 400 announced in October."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, red-hat, ibm]
date: 2026-12-12 07:36
image: /articles/red-hat-ibm-lightwell-1000-vulnerabilities/share.jpg
---

Red Hat and IBM say their AI-driven Lightwell initiative has now identified more than 1,000 previously unknown vulnerabilities in open source software, all of them in Java packages used in production. The figure, reported by Phoronix on Thursday, 10 December, is more than double the 400-plus vulnerabilities the two companies announced in October. Red Hat described the work in a blog post titled "What remediating 1000 novel vulnerabilities taught us about the era of AI-driven threats."

According to the statement quoted by Phoronix, the flaws were "identified, remediated, and packaged for active production Java environments." None of them had CVE identifiers or appeared on traditional vulnerability feeds, which means teams relying only on standard scanners would not have seen them.

## What Lightwell is

Lightwell is Red Hat's open source software supply chain service. Through it, Red Hat and IBM have delivered more than 100,000 validated packages for Java and Python. The October announcement focused on real-world Java code, and the new milestone continues that focus.

Gunnar Hellekson, vice president and general manager of Lightwell at Red Hat, has described the service in an earlier Red Hat blog post as "a data firehose, turning open source security fixes into a high-volume, real-time stream." Customers can consume signed binaries, source code and software bills of materials (SBOMs) in their existing tools. At a later stage, they can submit novel or version-specific vulnerabilities under an embargo window and receive certified, backported patches for legacy or pinned versions of dependencies such as Java or Python libraries. Hellekson wrote that a certified fix may be available within 24 hours through a service like Lightwell, while some organisations take six to nine months to push a patch into production.

## Not a trophy, the companies say

Red Hat framed the 1,000 figure as a warning more than an achievement. "We highlight this as an operational reality check, not as a trophy moment," the statement reads. "Every single one of these flaws sat inside mature, widely deployed Java packages." According to the statement, those packages support production banking systems, telecom backbones and healthcare infrastructure.

The point behind the numbers is that AI tools are now finding bugs in mature code faster than the traditional disclosure system can catalogue them. If defenders can find hundreds of new flaws in a few months, attackers using similar tools can too.

Hellekson has also cautioned that the service is not a cure on its own. "A clearinghouse service alone won't magically fix your security posture," he wrote, arguing that companies also need to modernise build pipelines and release processes.

## Why it matters for your business

If your applications run on Java, the main takeaway is that a clean vulnerability scan does not mean clean dependencies. Flaws without CVE numbers are invisible to tools that match against public feeds. Practical steps: know exactly which library versions you ship, keep SBOMs for your applications, and shorten the time it takes to get a patched dependency into production. The Red Hat figures suggest that the volume of fixes is going to rise, so organisations that still need months to deploy a patch will fall further behind. Companies paying for enterprise Java or Linux subscriptions should also ask their vendors how they handle vulnerabilities that never receive a CVE.

Source: [Phoronix](https://www.phoronix.com/news/Red-Hat-1K-Plus-Vulnerabilities), [Red Hat](https://redhat.com/en/blog/lightwell-reality-check), [Red Hat press release](https://redhat.com/en/about/press-releases/ibm-and-red-hat-remediate-more-400-previously-unknown-open-source-vulnerabilities)
