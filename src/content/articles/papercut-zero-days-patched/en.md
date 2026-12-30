---
title: "PaperCut patches are out: versions 26.0.8 and 25.0.15 fix seven security flaws"
description: "The updates close holes used in real attacks on PaperCut NG and MF print servers. Version 24 and older get no fix, and patching does not remove an intruder."
cover: "/images/library/lib-business-office-2/cover.webp"
coverAlt: "Office worker at a desk in a quiet office"
coverCredit: "Photo: Jadon Barnes xjadonx / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lone_office_worker_(Unsplash).jpg"
tags: [it-news, security, software]
date: 2026-12-30 07:44
image: /articles/papercut-zero-days-patched/share.jpg
---

PaperCut has released the promised security updates for its NG and MF print management software. Versions 26.0.8 and 25.0.15 fix seven vulnerabilities, two of them critical. The security bulletin is dated December 29, 2026. Attackers had combined up to four flaws to run their own code on servers reachable from the internet.

Companies and schools use PaperCut to control and bill printing. We wrote on December 25 that the maker had [asked customers to take exposed servers offline](/articles/papercut-ai-zero-day-attacks/) until the fix arrived.

## What the updates fix

All NG and MF versions are affected on Windows, Linux and macOS. PaperCut Hive, Pocket, Mobility Print and Print Deploy are not affected by these seven flaws.

- **CVE-2026-160619, 9.2 out of 10, MF:** code can be run remotely without logging in, through integrations with printing devices.
- **CVE-2026-160620, 9.2 out of 10, NG and MF:** someone can register a user name that the system treats as an administrator's name and so gain administrator rights.
- **The other five** score between 5.9 and 7.5. They concern settings that users with limited rights could read or change, writing files, and held print jobs that an outsider could view or cancel.

PaperCut knows of a small number of targeted attacks. It has not worked out which combination of flaws was used, and some of the seven were found only during the investigation.

## Which version to install

- **26.x up to 26.0.7:** install 26.0.8, even if you installed the update of December 10.
- **25.x up to 25.0.14:** install 25.0.15 or move to 26.0.8. On Linux and macOS 26.0.8 is recommended, because 25.0.15 lacks some earlier fixes there.
- **24.x and older:** there is no fix. You have to move to 26.0.8.

Watch out for Release Stations, the points where users collect held print jobs. If they run on separate computers, they will lose their connection after the update unless you completed the hardening steps of December 10 first.

If you cannot update at once, block all access to the server from the internet, including through a reverse proxy, and allow only trusted users and devices inside the network.

## Who found the attacks

PaperCut described the attacks as AI-assisted, based on briefings from security groups and Anthropic. According to The Hacker News, no public evidence shows which AI models the attackers used or how much of the work was automated. It is also unclear whether the same group is behind the campaign reported in September, which compromised at least 440 PaperCut instances.

The company credits Aharon Shuvax, Ismail Kamran of Echo Secure, Anthropic's Threats team and Attack Delta for their work on the flaws.

## Why it matters for your business

Installing the update closes the holes but does not remove an attacker who is already inside. If your server was reachable from the internet, check it before you call the case closed. Warning signs are:

- unknown accounts, or accounts created and quickly deleted
- scan actions or Site Servers nobody asked for
- unexpected .jar files in the server/lib-ext folder, which is normally free of them
- a missing, shortened or edited server.log
- unexplained restarts and connections to unknown addresses

If you find any of these, PaperCut advises you to wipe the application server, rebuild it and restore a backup made before the suspicious activity started. A warning from a vulnerability scanner alone is not proof of a break-in, because scanners only look at the version number.

Source: [The Hacker News](https://thehackernews.com/2026/12/papercut-ships-urgent-patches-after.html)
