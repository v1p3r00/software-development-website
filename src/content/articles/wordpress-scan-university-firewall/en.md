---
title: "Attacker used a university's firewall to scan more than 351,000 WordPress sites"
description: "Censys traced the campaign to an OPNsense firewall at an Indonesian university. Web shells were confirmed on six sites run by five organizations."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Network switches with patch cables"
coverCredit: "Photo: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-news, security, wordpress, web]
date: 2026-12-27 07:26
image: /articles/wordpress-scan-university-firewall/share.jpg
---

An attacker took over a firewall at an Indonesian university and used it to look for weak WordPress sites, security company Censys has found. The device was used from December 22, 2026. The operator's lists covered more than 351,000 websites, The Hacker News reported on December 25.

The confirmed damage is far smaller than the scan. Censys found web shells, hidden pages that let an outsider control a site, on six websites that belong to five organizations.

## A firewall turned into a base

The device runs OPNsense, a free firewall system built on FreeBSD. A firewall is supposed to keep attackers out. Here it stored the attacker's working folder and the malicious files, and it received the messages sent back by tested sites.

Censys could look inside because the folder was open to the public. It held 1,103 files, among them 424 Python scripts, 50 shell scripts and 15 compiled scanners.

## Upload forms were the target

The attacker looked for plugins that let visitors or administrators upload files:

- Drag and Drop Multiple File Upload for Contact Form 7, checked on more than 351,000 sites
- Forminator, checked on 54,029 sites
- File Manager, checked on 24,995 sites

If a plugin does not check uploads properly, an attacker can place a program on the server instead of a picture or a document. In this campaign the program was a web shell known as Alfa Team. Successful break-ins were reported to the operator through Telegram.

The toolkit refers to 14 vulnerabilities disclosed in 2026, plus some plugin flaws that have no official CVE number.

The five affected organizations include a DNA testing company, a workplace consultancy, a science communication project and a software company with two demo sites. Many of the other targets already had patched plugins.

## Cleaning up once was not enough

On some sites the malicious file was removed by hourly cleanups, and the attacker uploaded it again. Copies were also placed outside the folders that the cleanup covered. Deleting one suspicious file does not prove that a site is clean.

## Signs of AI help, no clear author

Seven of the scanners contain a path that points to OpenCode, an AI coding tool. The report says this suggests AI helped to write them.

Nobody has been identified. The files contain the user name "alireza" and a time zone setting that matches Iran, but such traces are easy to fake and are not enough to name a person or a country.

## Why it matters for your business

A small company site can end up on such a list simply because it runs a certain plugin. The scan does not care who owns the site.

- Update WordPress and every plugin, and delete the ones you do not use.
- Check whether your contact form really needs file uploads. If it does not, turn them off.
- Ask your host or developer to block the running of PHP files in upload folders.
- If you find a web shell, restore the site from a clean backup, change all passwords and look for unknown administrator accounts.
- Keep the firewall itself updated, and do not leave its management page open to the internet.

Source: [The Hacker News](https://thehackernews.com/2026/12/attacker-abuses-universitys-firewall-in.html)
