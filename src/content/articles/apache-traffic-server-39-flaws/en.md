---
title: "Apache Traffic Server 9.2.17 and 10.2.2 fix 39 flaws, two with a CVSS score of 10.0"
description: "The update patches request smuggling and access control bypass bugs in the caching proxy. No attacks have been reported, but admins are urged to upgrade."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Cables at the back of a server"
coverCredit: "Photo: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-news, security, web]
date: 2026-12-21 07:30
image: /articles/apache-traffic-server-39-flaws/share.jpg
---

The Apache Software Foundation has released Apache Traffic Server (ATS) 9.2.17 and 10.2.2, fixing 39 security vulnerabilities in the open source caching proxy. The project's management committee announced the releases on Tuesday, December 16, and the National Vulnerability Database received the 39 CVE records a day later. Two of the flaws carry the maximum CVSS 3.1 score of 10.0. No exploitation of any of them has been reported so far.

## The most serious bugs

ATS sits in front of web servers as a forward or reverse proxy and cache, handling large volumes of HTTP traffic. Apache itself rates 5 of the new flaws as important, 33 as moderate and 1 as low. According to The Hacker News, eight of them still reach 9.0 or higher under at least one CVSS version, and the security firm Corgea notes that Apache labels none of them critical.

The top issue is CVE-2026-150577 (CVSS 3.1 score 10.0). A request with two "Transfer-Encoding: chunked" header lines is treated as having no body, which lets an attacker smuggle a second, hidden request past the proxy. The bug is a regression from a hardening change made in April and first shipped in July's security release, which itself fixed 34 flaws. It affects versions 9.2.15 to 9.2.16, 10.1.4 to 10.1.5 and 10.2.0 to 10.2.1. Masaori Koshiba reported it.

CVE-2026-150543 (also 10.0 under CVSS 3.1) affects only the 10.2 branch. When the setting proxy.config.acl.subjects is set to PLUGIN and no verified client address is available, IP based access control rules in the remap configuration are skipped. Omkhar Arasaratnam and Abraxas Labs reported it.

CVE-2026-150536 (9.3) is another request smuggling bug. Header names that collide with the hash and length of a well known header are treated as that header. It affects every version from 9.0.0 onwards.

## Other notable fixes

CVE-2026-150582, rated important, lets clients get around ip_allow method restrictions, for example by sending a forbidden method in lowercase. Corgea also lists an OCSP response written into a fixed 10,240 byte stack buffer before its size is checked, and a TLS issue where ATS falls back to the certificate's Common Name when a non matching DNS name is present.

None of the three top rated flaws were in CISA's Known Exploited Vulnerabilities catalog at the end of the week, and Corgea found no public exploit code. Canada's Centre for Cyber Security urged administrators to apply the updates.

## How to update

Users of the 9.x branch should move to 9.2.17. Users of 10.1.x and 10.2.x should move to 10.2.2, as no new 10.1 build was released. Corgea points out that the traffic_server process must be restarted, because a configuration reload does not load the new binary. Distribution packages may lag behind, Debian bookworm's 9.2.5 package was still unfixed on December 17.

The upgrade also changes some behavior. Method matching in ip_allow allow lists is now exact, origin certificates that contain a DNS name no longer verify by Common Name, and a change to the cachekey prefix causes cache misses until the cache refills.

For systems that cannot be updated right away, Corgea suggests removing unneeded plugins, especially experimental ones that handle client input, and rejecting requests with several Transfer-Encoding lines or a repeated chunked value at a front end proxy or web application firewall. That rule only blocks CVE-2026-150577. No similar edge rule reliably stops the header collision bug.

## Why it matters for your business

Request smuggling flaws in a proxy can let attackers bypass security controls, poison caches or reach other users' sessions, depending on the setup behind it. Even if no attacks are known yet, fixes for 39 bugs give attackers a detailed map. Companies that run ATS directly, or use a CDN or hosting provider built on it, should confirm the version in use, plan a restart window and check whether the behavior changes affect their configuration.

Source: [The Hacker News](https://thehackernews.com/2026/12/apache-traffic-server-patches-39.html), [Corgea](https://corgea.com/research/apache-traffic-server-december-2026-request-smuggling-39-cves)
