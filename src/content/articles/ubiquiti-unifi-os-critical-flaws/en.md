---
title: "Ubiquiti fixes 10 UniFi OS flaws, one of which can let attackers skip the login"
description: "Three of the flaws are rated critical. Routers, gateways, recorders and storage devices need UniFi OS 6.1.13 or later. No attacks are known so far."
cover: "/images/library/lib-network-router-2/cover.webp"
coverAlt: "Internal components of a wireless router"
coverCredit: "Photo: Mk2010 / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Wireless_router,_internal_components_(LevelOne_WBR-6002).jpg"
tags: [it-news, security]
date: 2026-12-31 07:42
image: /articles/ubiquiti-unifi-os-critical-flaws/share.jpg
---

Ubiquiti has fixed ten security flaws in UniFi OS, the system that runs its routers, gateways, video recorders and network storage. The company published the advisory, Bulletin 075, on December 30, 2026. Three of the flaws are rated critical, and one of them can let an attacker get past the login under certain conditions.

Ubiquiti has not reported any attacks that use the flaws. Security company Arctic Wolf found no public exploit code either as of December 30.

## The three critical flaws

- **CVE-2026-162357 (score 9.0 out of 10)** is the login bypass. Sessions are not properly separated, so someone who can reach the device over the network may get into it without an account, if certain conditions are met.
- **CVE-2026-162355 (9.6)** lets a user with low privileges read sensitive information. It can then be used to change user accounts in a connected external directory.
- **CVE-2026-162356 (9.6)** has the same effect and comes from a missing permission check.

The two flaws with the highest score need an existing account with few rights. The login bypass scores lower, but it needs no account.

## The other seven

Four flaws are rated high. They allow an attacker to gain more rights on the device, change user accounts, alter directory settings or start a system restore without permission.

Three are rated medium. One of them, CVE-2026-162362, matters to anyone who buys or sells used equipment. Access or settings may survive a factory reset on affected devices. The other two are a database flaw that can leak data and an error that lets a user keep rights that should have been withdrawn.

## Which versions are safe

- **UniFi OS 6.1.13 or later** for Dream Machines, Dream Routers, Dream Wall, Cloud Gateways, Cloud Keys, Enterprise Firewalls, video recorders and network storage. Versions up to 6.1.12 are affected.
- **UniFi OS 5.2.18 or later** for the Express 7.
- **UniFi OS Server 6.0.27 or later** if you run the software on your own machine.

The flaws were reported by William Berthier and Rafael Cardoso Lino of Dague Offensive, Le Nguyen Khang, bugbunny.ai and a researcher known as @mrea-st.

It is not the first large batch this year. In July, Ubiquiti disclosed [25 flaws across its UniFi products](https://securityboulevard.com/2026/07/ubiquiti-discloses-25-security-flaws-across-unifi-ecosystem/).

## Why it matters for your business

UniFi equipment is popular with small offices, shops and hotels. The gateway decides who gets into the network, so a flaw there puts everything behind it at risk.

- **Update now.** Open the UniFi console, check the UniFi OS version and install the update. The network may drop for a few minutes, so do it outside working hours. Save a backup first.
- **Do not forget the smaller devices.** Cloud Keys, recorders and storage units have their own UniFi OS version.
- **Close outside access.** The management page should not be open to the whole internet. Use a VPN if you manage the network remotely.
- **Review the accounts.** Delete old users and check administrator rights, especially if UniFi is connected to a company directory.
- **Ask your IT provider.** If someone else manages the network, request written confirmation of the installed version.

If you bought a used device, update it first and then reset it again before you put it into service.

Source: [The Hacker News](https://thehackernews.com/2026/12/ubiquiti-patches-critical.html), [Arctic Wolf](https://arcticwolf.com/resources/blog/multiple-critical-and-high-severity-vulnerabilities-in-ubiquiti-unifi-os/)
