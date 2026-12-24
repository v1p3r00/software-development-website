---
title: "OpenWrt fixes a 13-year-old flaw that gives attackers root access to routers"
description: "Version 25.12.7 closes a 9.8-rated hole in the uhttpd web server. No password is needed to exploit it, and the older 24.10 series will not get a fix."
cover: "/images/library/lib-network-router/cover.webp"
coverAlt: "Wi-Fi router with external antennas"
coverCredit: "Photo: Dinkun Chen / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_Wi-Fi_ROUTER_TUF_6500.jpg"
tags: [it-news, security, routers]
date: 2026-12-24 07:34
image: /articles/openwrt-uhttpd-root-flaw/share.jpg
---

The OpenWrt project has fixed a critical flaw in its router operating system that lets an attacker take full control without logging in. The fix is in version 25.12.7, published on December 21. The bug is in code that dates back to 2013, The Hacker News reports.

## What is wrong

The flaw is in uhttpd, the small web server behind LuCI, the browser interface most people use to manage an OpenWrt router. A request to the interface that LuCI uses to talk to the system (ubus JSON-RPC) can corrupt the server's memory. An attacker can then run any command as root, the user with full rights.

The problem carries a severity score of 9.8 out of 10 and is tracked as GHSA-788h-w5m4-j5xv. It had no CVE number when the report was published, so scanners that search only by CVE may miss it. The person who reported it, known on GitHub as jro-calif, demonstrated root access on version 25.12.6. The advisory was published on December 13.

## How exposed you are

There is one important limit. OpenWrt's default firewall blocks access to the web server from the internet, so the attacker usually has to be on the local network already. That could be an infected laptop, a guest device or anyone else who can reach the management page.

Routers whose owners opened the web interface to the internet are in a much worse position. No attacks had been reported at the time of publication.

A strong admin password does not help. The flaw is triggered before the login step.

## What else the update brings

According to Linuxiac, version 25.12.7 also fixes two other uhttpd bugs that need no login, one of which can make the web interface unavailable. There are security fixes for dnsmasq, odhcpd, BusyBox, hostapd and procd too, and the Linux kernel moves from 6.12.112 to 6.12.122.

There are two known issues. On the Zyxel EX5601-T0, the internet port was renamed from "eth1" to "wan", so check the network settings after the update. Some setups that use SQM CAKE MQ traffic shaping may be slower than expected.

## How to update

1. Open LuCI and note the installed version and the exact router model.
2. Save a backup of the configuration to your computer.
3. Find your model in the OpenWrt Firmware Selector and download the 25.12.7 image.
4. Install it, then check that the internet connection, Wi-Fi and firewall rules work.

If you run a snapshot, you need one built on November 6 or later. If you build your own image, the uhttpd package must be version 2026.11.05~93b05e0b or newer.

The 24.10 series has reached the end of its life and gets no security fixes. Its users need to move to 25.12.

## What it means for you

Update this week if you can. If that is not possible, limit the web interface to a trusted network, or turn uhttpd off and manage the router over SSH.

Also check these points:

- The management page must not be reachable from the internet. Use a VPN if you need remote access.
- Guest Wi-Fi and smart home devices should not be able to open the router's management page.
- Some routers run OpenWrt without the owner knowing it, because a service provider or an IT contractor installed it. Ask the person who maintains the network at your office.

Sources: [The Hacker News](https://thehackernews.com/2026/12/openwrt-patches-13-year-old-router-web.html), [Linuxiac](https://linuxiac.com/openwrt-25-12-7-fixes-critical-flaw-allowing-unauthenticated-root-access/)
