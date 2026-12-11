---
title: "Apache HTTP Server 2.4.72 fixes critical mod_http2 flaw that hits servers doing reverse DNS lookups"
description: "CVE-2026-137827 can corrupt heap memory and possibly allow remote code execution. The release fixes 14 security flaws in total."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "CCTV cameras on the edge of a roof"
coverCredit: "Photo: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-news, security, apache]
date: 2026-12-11 07:32
image: /articles/apache-mod-http2-critical-flaw/share.jpg
---

The Apache Software Foundation released Apache HTTP Server 2.4.72 on Wednesday, 9 December, fixing a critical vulnerability in mod_http2, the module that handles HTTP/2 traffic. The flaw, CVE-2026-137827, lets a remote attacker corrupt heap memory and crash a server child process, which could lead to remote code execution. It affects versions 2.4.17 through 2.4.71, but only on servers that have HTTP/2 enabled and that perform reverse DNS lookups on client addresses.

According to the project's advisory, the bug is caused by missing synchronization in mod_http2 and can be triggered "via concurrent HTTP/2 requests to a resource that requires a reverse DNS lookup of the client address." Bartlomiej Dmitruk of striga.ai reported it to the Apache team on 24 November.

## Who is exposed

The conditions narrow the risk, but administrators should not assume they are safe. Apache only offers HTTP/1.1 by default until a Protocols directive adds HTTP/2, but many hosting setups turn HTTP/2 on. The HostnameLookups directive ships set to Off, yet The Hacker News points out that an access rule such as "Require host" triggers a reverse DNS lookup even when HostnameLookups is off. The advisory itself names "Require host" and "HostnameLookups On" as examples of affected configurations.

The advisory also warns that "all releases of mod_http2 from GitHub are affected by this issue." The standalone module's GitHub repository was archived by its owner in June, and no fixed standalone release has been named.

At the time of reporting, there was no public exploit code and no reports of attacks. Netcraft's November survey counted Apache on about 2.66 million web-facing computers, or 16.77% of those measured, though how many run a vulnerable configuration is unknown.

## Thirteen other fixes

Version 2.4.72 fixes 14 vulnerabilities in total: one critical, four important, four moderate and five low. Among the important ones is CVE-2026-130807, a use-after-free in mod_ssl that an unauthenticated client can trigger by sending a TLS protocol error on an HTTP/2 connection with requests still in progress. It can crash a child process and possibly allow code execution, and it does not depend on reverse DNS. It was found by Simon Scannell and Anthony Weems of Google Cloud Vulnerability Research and by Adam Kues of Assetnote.

Another important bug, CVE-2026-121991, is a use-after-free in mod_ssl that can cause a crash or the acceptance of an unverified client certificate. Two more important issues in mod_http2 let attackers crash child processes. The moderate and low fixes include a per-location authentication bypass involving HTTP/2 and TLS 1.2, race conditions in cached authentication that can probabilistically bypass Basic or Digest authentication, an incorrect authorization issue in mod_authnz_ldap and a local privilege escalation in htcacheclean.

This is the second critical mod_http2 fix in a month. On 11 November, Apache patched CVE-2026-119618, which could allow unauthenticated code execution on servers with HTTP/2 enabled. Anthropic's OSS Scanner and Google Cloud Vulnerability Research were credited with that find. Dmitruk also co-discovered an earlier critical HTTP/2 flaw fixed in May.

## How to fix it

The project recommends upgrading to 2.4.72. The advisory lists no interim workaround. Turning off HTTP/2 removes the path to this specific bug, but it is not a replacement for upgrading, since other fixes in the release cover code that has nothing to do with HTTP/2. Removing "Require host" rules stops the lookups but also removes an access control, so an equivalent rule needs to be in place first.

Linux users should watch for distribution packages. The Hacker News reported that Debian 12 already had a fixed package (2.4.72-1~deb12u1) while Debian 13 was still listed as vulnerable.

## Why it matters for your business

Apache still runs a large share of company websites, intranets and reverse proxies. Check which of your servers run 2.4.17 to 2.4.71 with HTTP/2 enabled, search configurations for "Require host" and "HostnameLookups On", and schedule the upgrade or the distribution update as a priority. If you bundle mod_http2 from GitHub, you need to move to the module shipped with 2.4.72.

Source: [The Hacker News](https://thehackernews.com/2026/12/apache-patches-critical-http2-flaw-that.html), [Apache HTTP Server security advisories](https://httpd.apache.org/security/vulnerabilities_24.html)
