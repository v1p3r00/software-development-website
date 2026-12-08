---
title: "Microsoft patches an Age of Empires II bug that allowed takeover by game invite"
description: "A malicious invite could let attackers control the victim's computer."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Work tables in the contest area of a hacker conference"
coverCredit: "Photo: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-news, security, vulnerabilities, gaming]
date: 2026-07-15 22:15
---

Microsoft has fixed a serious security flaw in Age of Empires II: Definitive Edition, the remastered version of the 1999 strategy game. The bug, tracked as CVE-2026-50663, could let an attacker take over a player's computer through a malicious multiplayer lobby, TechCrunch reported on 15 July 2026. The fix shipped in Microsoft's July Patch Tuesday updates.

## How the attack worked

Microsoft classifies the flaw as a remote code execution vulnerability with a CVSS score of 8.8 out of 10. The security researcher Rick de Jager demonstrated it in a video posted on X and summed up the attack in one line:

[Join an attacker's lobby, (auto-)accept UCG, and you get remote code execution. (Rick de Jager on X)](https://x.com/rdjgr/status/2077331427549421918)

In practice, a victim only had to join a game lobby set up by an attacker and accept the custom content that the game offers to download, which can happen automatically. According to the security company Rapid7, successful exploitation "allows an attacker to place malicious files in unexpected locations" on the target system. Files placed in the wrong spot can then be used to run the attacker's code, which effectively hands over control of the computer.

## Was anyone attacked?

There is no evidence that the bug was exploited in the wild, TechCrunch reported. Microsoft rated exploitation as "less likely," and the flaw was not publicly disclosed before the patch. Players who keep the game updated through Steam or the Xbox app receive the fix automatically.

## A record Patch Tuesday

The Age of Empires fix was one of many. Rapid7 counted 622 vulnerabilities addressed in Microsoft's July 2026 updates, released on 14 July, including a record 416 in Windows alone. TechCrunch linked the growing numbers partly to security researchers using AI tools to find bugs faster.

## Why games are a target

Multiplayer games often download maps, mods and scenarios from other players, which makes them a path for malicious files. The same pattern has appeared in other titles where custom content or lobby invites were used to deliver code. A game first released in 1999 is a reminder that old code paths can stay exposed for years when a title is remastered and put back online with a new player base.

## What players should do

Update the game, and be careful about joining lobbies from strangers and accepting custom content automatically until the patch is installed.

Also reported by [Rapid7](https://www.rapid7.com/blog/post/em-patch-tuesday-july-2026/).

Source: [TechCrunch](https://techcrunch.com/2026/07/15/microsoft-patches-bug-in-video-game-age-of-empires-ii/), 15 July 2026
