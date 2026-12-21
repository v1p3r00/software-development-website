---
title: "Suspected Iranian hackers use fake Atlantic Council and CBS News sites to plant backdoors"
description: "Security firm Iru says lookalike meeting and guest booking pages trick think-tank experts into pasting commands that install macOS and Windows backdoors."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Close-up of an electronic circuit board"
coverCredit: "Photo: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-news, security, espionage, macos]
date: 2026-12-21 07:25
image: /articles/iranian-hackers-fake-atlantic-council-sites/share.jpg
---

A suspected Iranian espionage group has built lookalike websites of the Atlantic Council think tank and CBS News to infect policy experts with backdoors on macOS and Windows, according to research from the security firm Iru published this week. The fake pages pose as meeting portals and guest booking forms, and use a ClickFix style trick that tells visitors to paste a command into their own Terminal or Windows Run box. The targets are think-tank fellows, former government officials, academics and other experts whom journalists ask for comment.

## How the lure works

The fake Atlantic Council site is a meeting portal on a lookalike domain. When a visitor arrives, it shows a bogus Cloudflare verification check. On a Mac, the check asks the user to paste a command into Terminal, which downloads an app called RandApp. Iru named the campaign after it. RandApp then installs a backdoor that Iru calls DotNetAgent, built with Microsoft's .NET Native AOT technology, The Hacker News reports.

The lookalike CBS News site, on a domain ending in .date, later hosted a fake guest invitation form. The campaign was "built to reach think-tank fellows, former officials, and outside experts", Iru researcher Cristian Molina wrote, as quoted by CyberScoop.

## What the malware does

On macOS, DotNetAgent installs itself as a LaunchAgent named com.updatechecker.myrandapp. It contacts its command server every 300 seconds, with a random wait of 60 to 120 seconds before each check. It can run shell commands and download and upload files.

Windows users get a different tool with the same abilities, a C++ backdoor delivered as a file named umpdc.dll. It shares no code with DotNetAgent. The ClickFix command on Windows downloads several payloads, copies one of them to the user profile and runs it as PowerShell. That stager picks the backdoor by its exact size of 355,840 bytes. Persistence comes from a COM hijack and a scheduled task called "Check System Updates", which every five minutes runs DataExchangeHost.exe, a legitimate Windows program, next to the malicious DLL. Iru suspects DLL sideloading, but has not confirmed it.

## Why researchers point to Iran

The attribution is cautious. Iru assesses an Iranian government link with moderate confidence and the targeting with high confidence, CyberScoop reports. Part of the evidence is timing. Domain registrations began on February 17, 2026, days before the US and Israeli attacks on Iran started, and continued through late July. Delivery of the malware dates back to July, and the fake Atlantic Council portal was in use from August 13, according to The Hacker News.

"The campaign's infrastructure tracks the war calendar," Molina wrote. He also noted that one link between the samples "rests on size alone, since VirusTotal holds no copy of wsmsvc.b", one of the downloaded files. It is not clear whether any targets were actually compromised.

According to Iru, CBS News, the Atlantic Council and the RAND Corporation have no connection to the campaign.

## Why it matters for your business

ClickFix attacks work because the victim runs the malicious command personally, which can slip past security tools that watch downloads and email attachments. Iru advises security teams at think tanks, policy groups and media outlets to treat any meeting or guest booking page that asks visitors to paste a command into Terminal or the Run box as malicious. The same rule applies to any company. No genuine website or verification check needs that. Staff who receive invitations from well known organizations should check the domain carefully and, when in doubt, confirm the invitation through a known contact.

Source: [The Hacker News](https://thehackernews.com/2026/12/suspected-iranian-hackers-use-fake.html), [CyberScoop](https://cyberscoop.com/iranian-hackers-fake-cbs-news-atlantic-council-randapp-dotnetagent/)
