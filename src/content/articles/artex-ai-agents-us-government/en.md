---
title: "AI agents targeted 51 US government bodies and breached defence suppliers"
description: "SOCRadar found five exposed attacker servers with logs of AI agents at work. Most campaigns used the open-source ARTEX tool, and three defence suppliers were breached."
cover: "/images/library/lib-security-cctv/cover.webp"
coverAlt: "Surveillance camera on a pole"
coverCredit: "Photo: Holzklöppel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Surveillance_camera_in_K%C3%B6nigsdorf.jpg"
tags: [it-news, security, ai]
date: 2026-12-25 07:39
image: /articles/artex-ai-agents-us-government/share.jpg
---

AI agents working for hackers probed or attacked 51 US government organisations and broke into three defence suppliers, according to research published on Wednesday, 23 December 2026, by the security company SOCRadar. The findings come from five servers that the attackers themselves left open to the internet. They held agent transcripts, custom scripts and stolen data, CyberScoop reports.

## People chose targets, agents did the work

SOCRadar describes five separate campaigns. Human operators picked the targets, while AI agents handled scanning, exploitation and documentation. Most of the activity used ARTEX, a freely available attack framework, and it grew over the past two months.

The researchers did not tie the campaigns to one group, and the operators used different languages. Faruk Şener, a senior threat researcher at SOCRadar, told CyberScoop that the team "found no evidence of state direction." The activity fits independent actors misusing a freely available tool, according to Şener.

## What the agents reached

- At three defence suppliers, agents ran code on the companies' systems.
- At a federal foreign affairs department, they exploited a Windows flaw known as NemesIIS, gained administrator rights on a database server and took 1,221 files. Of these, 120 were marked "Sensitive But Unclassified."
- At a federal health department, an agent got into the console of a content platform, created its own administrator account and extracted 14 password hashes.
- On a Defense Department software development platform, agents registered under false identities, one of them as an Air Force colonel. They received access tokens, but the accounts kept low privileges.
- At a US firearms maker, an agent copied a full database through an exposed file upload function. It held orders and accounts linked to 14 government and police email domains.

Some attempts failed. In one campaign, agents tested 108 pairs of login details from 81 government and military email domains against mail servers, and none was confirmed as working.

## How widespread the tool is

A search on 4 November found 1,852 openly reachable consoles running ARTEX or renamed copies of it. On 21 December, a company feed counted 23,755 hosts in 103 countries running ARTEX or two similar frameworks. The United States led with 5,840.

The report fits a longer series of incidents. The FBI [warned about ARTEX and AI agents](/articles/fbi-warns-ai-agents-automate-attacks/) earlier in December, and US officials suspect that the tool was used to [breach CIA and FBI networks](/articles/china-linked-hackers-ai-cia-fbi/). This month the British firm Infrawatch mapped 80 government agencies affected by attackers who used ARTEX against NemesIIS.

SOCRadar began notifying the affected organisations before it published the research.

## Why it matters for your business

The entry points on the list are familiar ones: an open upload form, an exposed admin console, a registration page that trusts whatever the user types. Agents make it cheap to try them on thousands of sites, so smaller companies and suppliers of larger clients should expect the same scans. Close admin interfaces to the public internet, restrict and check file uploads, verify new accounts and install security updates for Windows servers quickly. Set an alert for new administrator accounts, because an agent created exactly such an account in the health department case.

Source: [CyberScoop](https://cyberscoop.com/exposed-servers-artex-ai-agents-target-us-government-defense-suppliers/)
