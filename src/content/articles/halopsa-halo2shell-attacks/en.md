---
title: "Attackers exploit Halo2Shell flaw in unpatched HaloPSA servers used by IT providers"
description: "Halo has patched its own cloud, but self-hosted HaloPSA servers need versions 2.250.115 or 2.264.9. Updating does not remove an intruder who is already inside."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Cables at the back of a server"
coverCredit: "Photo: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-news, security, software]
date: 2026-12-30 07:37
image: /articles/halopsa-halo2shell-attacks/share.jpg
---

Attackers are exploiting a critical flaw called Halo2Shell in HaloPSA servers that have not been updated, the software's maker Halo confirmed on December 28, 2026. IT service providers and internal IT teams use HaloPSA for support tickets, billing and communication with clients. The flaw lets an outsider become administrator without logging in and then take control of the Windows server.

## Who is affected

The danger concerns customers who run HaloPSA on their own servers. Halo says of its cloud version: "Hosted instances are all patched and show no evidence of compromise."

The security firm Huntress says at least one organization had been hit by December 28. It had not yet installed the update, and the incident was contained before it went further. BleepingComputer reports that Huntress saw more than 220 attack requests from three IP addresses.

A successful attack could expose customer data, passwords and API keys. It could also reveal the credentials of connected services, such as Microsoft 365 and remote management tools. That is why an attack on a single IT provider can reach many of its clients.

## How Halo reacted

Independent researcher Sean Bales published the details and working attack code on December 27. According to BleepingComputer, Halo reacted within hours:

- December 27, 20:35 UTC: the code is published. About an hour later Halo switches on the first filters.
- 22:37 UTC: it takes all hosted customers offline as a precaution, in six regions.
- December 28, 06:25 UTC: all hosted instances are patched and running again.
- Afternoon of December 28: Halo confirms attacks on self-hosted servers.

The flaw has no CVE number yet, which means that scanners relying on such numbers may miss it.

## How to fix it

The patched versions are 2.250.115 (stable) and 2.264.9 (beta). Halo strongly recommends taking a self-hosted server offline until the update is installed. Save the logs and back up the database before you start, because you may need them as evidence.

The company also warns: "Upgrading does not remove an attacker who already got in." Stolen API keys, changed passwords and leftover Windows accounts can still work after the update. The checks should therefore be done on every self-hosted server, whenever it was patched. Look at activity from December 27 onwards for:

- API keys and administrator accounts nobody on your team created
- new Windows accounts, services or scheduled tasks
- a web.config file in a SentItems folder
- unusual programs started by the web server

Halo also advises checking that the SQL Server account used by HaloPSA does not have the highest, sysadmin role. If you suspect a break-in, isolate the machine, keep the logs and contact Halo support.

## Why it matters for your business

Even if you have never heard of HaloPSA, your IT provider may use it. Send them a short email with three points: whether they run it on their own server, when they updated it, and whether they checked for signs of a break-in. Ask for a written answer.

If the answer is worrying, change the passwords and API keys that the provider stores for you, starting with Microsoft 365 administrator accounts and remote access. Remove any access the provider no longer needs, and turn on multi-factor login for the rest.

Source: [The Hacker News](https://thehackernews.com/2026/12/halo-confirms-hackers-are-exploiting.html), [BleepingComputer](https://www.bleepingcomputer.com/news/security/halopsa-urges-self-hosted-users-to-go-offline-amid-zero-day-attacks/)
