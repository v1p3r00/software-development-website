---
title: "ESET links Sednit spying on Ukrainian military to two implants"
description: "BeardShell and Covenant have been in use since at least April 2024."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Network switches with patch cables"
coverCredit: "Photo: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-news, security, apt]
date: 2026-03-10 13:15
---

The Russian state-backed hacking group Sednit has been spying on Ukrainian military personnel since at least April 2024 with a toolkit built around two implants, BeardShell and Covenant, according to research by the Slovak security company ESET. Help Net Security reported the findings on 10 March 2026. Each implant uses a different cloud storage provider for its communication, so the operation can survive if one channel is shut down.

## Who is Sednit

Sednit, also tracked as APT28 or Fancy Bear, is one of the best known Russian cyber espionage groups. In 2016 the US Department of Justice tied it to Unit 26165 of the GRU, Russia's military intelligence service.

## Where it started: SlimAgent

The investigation goes back to April 2024, when Ukraine's computer emergency response team CERT-UA found a tool called SlimAgent on a Ukrainian government computer. SlimAgent logs keystrokes, takes screenshots and collects clipboard data.

ESET found older, similar samples that had been used as early as 2018 against government bodies in two European countries. The researchers say SlimAgent appears to have evolved from the keylogger module of Xagent, a backdoor that Sednit used exclusively for more than six years.

## BeardShell

BeardShell was found on the same Ukrainian machine in 2024. It runs PowerShell commands inside a .NET runtime and uses the cloud storage service Icedrive as its command and control channel, which makes its traffic look like ordinary cloud use. ESET says with high confidence that BeardShell belongs to Sednit, because it uses a rare obfuscation technique also seen in other Sednit tools and was found alongside SlimAgent. The implant was used through 2025 and into 2026, mainly in long term operations against Ukrainian military personnel.

## Covenant

Covenant is an open source .NET framework for post-exploitation, the stage after attackers get in, with more than 90 built in tasks such as stealing data, monitoring the target and moving through networks. Since 2023, Sednit has modified it and made it the group's main espionage implant. BeardShell serves as a fallback if Covenant's cloud infrastructure is taken down.

In 2025, ESET's analysis of the cloud drives used by Covenant found machines that had been monitored for more than six months. In January 2026, according to CERT-UA, Sednit used Covenant in spearphishing campaigns that exploited a vulnerability tracked as CVE-2026-21509.

## Continuity in the team

ESET notes that the tools share code and techniques with Sednit's malware from the 2010s, which suggests that at least part of the same development team is still at work.

## Why it matters

Using legitimate cloud storage for command and control makes detection harder, because blocking such services outright is often not an option. The layered design, with a backup implant ready if the main one is disrupted, shows how much effort Sednit puts into long term access to Ukrainian military targets. Defenders can use ESET's findings to look for both implants and their cloud traffic.

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/03/10/sednit-espionage-toolkit-stealing-data/), 10 March 2026
