---
title: "PaperCut warns of AI-generated zero-day attacks, patch due on 28 December"
description: "Attackers are exploiting undisclosed flaws in internet-facing PaperCut NG and MF servers. The company asks customers to take them off the internet until the fix arrives."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Teams at a capture-the-flag hacking contest at DEF CON"
coverCredit: "Photo: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-news, security, vulnerabilities]
date: 2026-12-25 07:44
image: /articles/papercut-ai-zero-day-attacks/share.jpg
---

PaperCut has told customers to cut their NG and MF print management servers off from the internet because attackers are exploiting flaws that have no available patch. In an advisory dated 24 December 2026, the company describes "complex AI generated multi-step attacks" against internet-facing servers. Fixes are due on 28 December at 23:00 UTC.

## What is known

PaperCut says it is "aware of targeted exploitation of servers." It learned of the flaws from private reports by security intelligence groups and by Anthropic. According to PaperCut, Anthropic's researchers noticed suspicious activity and used the company's Claude model to identify possible exploits and reproduce them in a lab.

The company has not published CVE numbers, technical details, the identity of the attackers or the number of compromised servers. It promises more information after the updates are out.

PaperCut believes the attacks were timed for the year-end holidays, when IT teams are short-staffed.

## Which versions are affected

- The fixed releases will be NG and MF 26.0.8 and 25.0.15.
- The recent 26.0.7 and 25.0.14 releases are vulnerable and also need the update.
- Version 24 and older will not get a patch. PaperCut says backporting is not technically feasible and advises moving to a newer branch now.
- PaperCut Hive, PaperCut Pocket, Mobility Print and Print Deploy are not affected.

## What to do before the patch

PaperCut asks customers to block all public internet access to the servers, including access through a reverse proxy, and admits that taking them offline may disrupt work. It also wants them to look for signs of a break-in:

- unknown administrator accounts, or accounts that were created and then deleted
- unexpected changes in rights, scan actions or Site Servers
- unfamiliar plugins in the server/lib-ext folder
- missing, shortened or edited server.log files
- unexplained service restarts and outbound connections to unknown addresses

If a compromise is suspected, the advice is to start incident response, wipe the application server completely and rebuild it from clean backups.

## Second wave in a few months

This is the second series of AI-assisted attacks on PaperCut customers in recent months. We covered the first one when attackers [planted remote access tools on PaperCut servers](/articles/papercut-servers-remote-access/) in August. GreyNoise later reported that a suspected Russian-speaking actor used hundreds of AI agents in a campaign that compromised at least 440 PaperCut instances in 48 countries. It is not clear whether the two waves are connected.

Speed is a concern after the release too. "The industry is finding that within 24 to 48 hours automated bots are reverse engineering and weaponizing fixes," PaperCut says.

## Why it matters for your business

If you run PaperCut NG or MF, check today whether its web interface is reachable from outside and close it. Assign someone to install the update as soon as it appears through the "check for upgrades" function, which means the night of 28 to 29 December in Central Europe. If you are on version 24 or older, plan the move to version 26 first, because the fix will not reach you otherwise.

Sources: [BleepingComputer](https://www.bleepingcomputer.com/news/security/papercut-ng-mf-servers-targeted-in-ai-assisted-zero-day-attacks/), [The Hacker News](https://thehackernews.com/2026/12/papercut-warns-of-ai-generated-attacks.html)
