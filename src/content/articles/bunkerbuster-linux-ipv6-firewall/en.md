---
title: "BunkerBuster flaw in the Linux kernel lets IPv6 traffic slip past the firewall"
description: "Researchers reached a blocked SSH port on an Ubuntu server. Ubuntu, Debian, Red Hat and Amazon Linux had no fixed stable kernels as of December 29."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Stickers and pins about Linux and free software on a table"
coverCredit: "Photo: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-news, security, linux]
date: 2026-12-31 07:41
image: /articles/bunkerbuster-linux-ipv6-firewall/share.jpg
---

A newly disclosed flaw in the Linux kernel lets traffic from the public internet reach services that a server's own firewall is set to block. Security company Ikotas Labs published it on December 28, 2026 under the name BunkerBuster. It works only over IPv6 and is tracked as CVE-2026-157642. The Hacker News reported on December 29 that Ubuntu, Debian, Red Hat Enterprise Linux and Amazon Linux had not yet shipped fixed kernels for their stable releases.

No attacks using the flaw have been reported.

## How the firewall is fooled

Large IPv6 messages can travel in pieces, called fragments. The kernel puts them back together before the firewall checks them. If the message also carries certain optional headers, the kernel notes the wrong position for the port number, which says what service the packet is meant for.

The firewall then checks one port while the kernel delivers the packet to another. A packet aimed at a blocked service can pass under a rule that allows something else.

## What the researchers showed

The test target was an Ubuntu 24.04 LTS server with SSH, the remote login service, on port 2222. A normal connection was dropped by the firewall. A connection made through the flaw got an answer from SSH while the blocking rule stayed in place. The researchers also reproduced the problem on Arch Linux.

The flaw does not log anyone in. "The service's own authentication still applies," the company says. In the demonstration, the researchers signed in as a regular user with a password.

The test did not cover IPv4 rules, separate firewall appliances or the security groups of cloud providers. Nobody has established how many servers can be reached this way.

## Patch status

The bug has been in the kernel since version 3.13 from January 2014. The first fixed kernel releases are 6.6.166, 6.12.123, 6.18.69 and 7.3.10. Version 7.4 and later include the fix. No fixed release is listed for the 5.10, 5.15 and 6.1 series, which does not mean that they are safe.

The state of the distributions, as reported on December 29:

- **Ubuntu:** rated medium. Work on fixes is in progress for 24.04 LTS and newer, and older LTS releases are marked vulnerable.
- **Debian:** the kernels of Debian 12 and 13 are vulnerable.
- **Red Hat:** RHEL 8, 9 and 10 are affected. The flaw is rated important, with a preliminary score of 7.6.
- **Amazon Linux:** fixes are pending.

A similar flaw, CVE-2026-139281, became public on November 30. Its patch does not fix BunkerBuster, so a server updated earlier in December can still be exposed.

## Why it matters for your business

If you rent a Linux server with IPv6 and rely only on its built-in firewall, do not assume that blocked services are out of reach.

- **Add a second layer.** Use your hosting provider's network firewall for IPv6 as well.
- **Protect the services themselves.** Use keys instead of passwords for SSH, and set a strong password on databases and admin pages even if they are "closed".
- **Bind internal services to the local address** if nobody needs them from outside.
- **Turn off IPv6 only if you do not use it.** Red Hat suggests this as a temporary measure, but it can break applications and container networks.
- **Watch for the kernel update** and restart the server after installing it. Check both CVE numbers.

Source: [The Hacker News](https://thehackernews.com/2026/12/new-bunkerbuster-linux-kernel-flaw-lets.html), [The Hacker News on the earlier flaw](https://thehackernews.com/2026/12/critical-21-year-old-linux-kernel-flaw.html)
