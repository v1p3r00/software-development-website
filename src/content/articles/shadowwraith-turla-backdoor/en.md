---
title: "Microsoft details ShadowWraith, a .NET backdoor tied to Russia's Turla espionage group"
description: "Microsoft says ShadowWraith compiles and runs C# code in memory and is used by Storm-2453, a likely sub-cluster of Secret Blizzard, also known as Turla."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Work tables in the contest area of a hacker conference"
coverCredit: "Photo: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-news, security, malware, microsoft]
date: 2026-12-13 07:32
image: /articles/shadowwraith-turla-backdoor/share.jpg
---

Microsoft Threat Intelligence has published a technical analysis of ShadowWraith, a Windows backdoor that receives C# source code from its operators, compiles it and runs it in memory on infected machines. In a report released on Thursday, 11 December, Microsoft links the malware to Storm-2453, a group it assesses "with moderate confidence is a sub-cluster of Secret Blizzard". Secret Blizzard is Microsoft's name for the Russian state-sponsored espionage group that other researchers call Turla.

The same report also covers FrostyMorph, an obfuscation tool used to protect other Secret Blizzard malware, and Microsoft has released a free deobfuscator for it on GitHub.

## How ShadowWraith works

The analysis is based on one sample, a 64-bit .NET executable. Its central feature is flexibility. Operators can send a block of C# code to be compiled and executed once, or have the backdoor compile it into a module that stays in memory for repeated use. Because the code never needs to be written to disk as a separate tool, this approach makes detection harder.

Other commands change a module's polling interval, add or remove command-and-control servers, stop execution, or remove the implant and its traces. The configuration is stored as XML, either in a file at a fixed path or as an encrypted copy built into the program. Microsoft says only the built-in copy has been seen in use, but assesses that an operator could load a file later. A single configuration can list several command servers.

The traffic is well protected. Each outgoing message is encrypted with a fresh 32-byte AES key, which is in turn wrapped with an RSA public key from the configuration. The message hash is signed so that the server can verify the implant. A second, configurable obfuscation layer, XOR in the analyzed samples, is applied before the data is sent in an HTTP POST request.

## Who is behind it and who is targeted

"Russian state actor Secret Blizzard extensively uses sophisticated custom .NET-based espionage frameworks," Microsoft writes. US agency CISA attributed the group's Snake malware to a unit within Russia's FSB Center 16 in May 2023.

According to Microsoft, Storm-2453 mainly targets networks in Asia and the Middle East. A second sub-cluster, associated with the Kazuar backdoor, focuses on Europe, Asia and South America. Both actively target Ukraine, where much of Secret Blizzard's current activity is concentrated. The group's typical targets include foreign ministries, embassies, government offices, defense departments and defense companies, and the stolen data includes documents, PDFs and email.

The Kazuar sub-cluster uses a framework Microsoft calls FrostyStash, which Google disclosed in June under the name STOCKSTAY. FrostyMorph, called K1MORPHER by Google, hides strings and constants in FrostyStash and Kazuar and derives its decoding key from a GUID in the .NET assembly metadata. Microsoft's deobfuscator requires the .NET 10 SDK, and the README advises running it only in a sandbox.

The reports do not say when ShadowWraith was first observed, how it reaches a machine or how many organizations are affected.

## Why it matters for your business

The report names no software vulnerability, so there is nothing to patch. The response is detection and hardening. Most companies are not in Secret Blizzard's target list, but organizations working with governments, diplomacy or defense, including suppliers, should take note.

- Check that Microsoft Defender flags Backdoor:Win64/ShadowWraith.A!dha and Backdoor:MSIL/ShadowWraith.B!dha, and watch for the Defender for Endpoint alert "Secret Blizzard actor activity detected".
- Microsoft recommends turning on network protection, tamper protection, EDR in block mode, cloud-delivered and real-time protection, and attack surface reduction rules.
- Restrict outbound RDP connections to public networks with a firewall rule.
- Hunt for unusual in-memory .NET compilation on endpoints where developer tools are not expected.

Source: [Microsoft Security Blog](https://www.microsoft.com/en-us/security/blog/2026/12/11/shadowwraith-frostymorph-reverse-engineering-secret-blizzards-net-arsenal/), [The Hacker News](https://thehackernews.com/2026/12/microsoft-details-shadowwraith-windows.html)
