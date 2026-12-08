---
title: "ESET finds China-aligned group spreading malware via Group Policy"
description: "LongNosedGoblin targeted governments in Southeast Asia and Japan."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Network switches with patch cables"
coverCredit: "Photo: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-news, security, apt, windows]
date: 2025-12-18 12:15
---

ESET has documented a previously unknown China-aligned espionage group that it calls LongNosedGoblin. Help Net Security reported the research on 18 December 2025. The group targets government institutions in Southeast Asia and Japan and uses Windows Group Policy to spread its malware inside networks.

## Discovery

ESET first detected the group in 2024 while investigating suspicious activity in the network of a government organisation in Southeast Asia. Its analysis linked the activity to operations going back to at least September 2023. In September 2025, ESET saw renewed activity in the same region. The research was carried out by ESET's Anton Cherepanov and Peter Strýček.

## Spreading through Group Policy

Group Policy is a Windows feature that administrators use with Active Directory to manage settings on many machines at once. LongNosedGoblin abuses it to push malicious components to other computers in the domain. This lets the group spread inside a network without exploiting vulnerabilities again and again, and its activity blends in with normal administrative traffic.

## Cloud services as control channels

The malware receives commands and exchanges data through cloud services. ESET observed Microsoft OneDrive and Google Drive being used for this. In one case, a variant of the NosyDoor backdoor that targeted an organisation in an EU country used Yandex Disk as its command server.

## The toolset

- NosyHistorian, a C#/.NET tool that collects browsing history from Chrome, Edge and Firefox, is one of the first tools deployed
- NosyDoor gathers the machine name, user name, OS version and process details, and can steal or delete files and run shell commands
- NosyStealer targets browser data in Edge and Chrome
- NosyDownloader runs obfuscated commands and loads payloads directly into memory
- NosyLogger, a keylogger that ESET believes is a modified version of the open-source DuckSharp project
- A reverse SOCKS5 proxy for remote network access and a tool that launched other programs, in one case a recorder, likely FFmpeg, that captured audio and video

## Shared malware

"The use of this NosyDoor variant suggests that the malware may be shared among multiple China-aligned threat groups," said ESET researcher Anton Cherepanov.

Source: [Help Net Security](https://www.helpnetsecurity.com/2025/12/18/eset-china-aligned-apt-group-policy/), 18 December 2025
