---
title: "Attacker took over sessions on 94 unpatched Citrix gateways in eight seconds"
description: "SOCRadar found the attacker's own files in an open directory. The flaw, CVE-2026-19490, has had a fix since August."
cover: "/images/library/lib-network-router/cover.webp"
coverAlt: "Wi-Fi router with external antennas"
coverCredit: "Photo: Dinkun Chen / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_Wi-Fi_ROUTER_TUF_6500.jpg"
tags: [it-news, security, vulnerabilities]
date: 2026-12-31 07:40
image: /articles/citrix-netscaler-94-sessions/share.jpg
---

An unknown attacker obtained valid login sessions on 94 Citrix NetScaler devices within eight seconds on December 24, 2026, according to security company SOCRadar. The attack used CVE-2026-19490, a critical flaw that lets someone skip the login. Citrix [released the fix in August](/articles/citrix-netscaler-cve-2026-19490/), so every one of those devices was about four months behind on updates.

NetScaler devices sit at the edge of a company network and give employees remote access. A valid session there means the device treats the attacker as a signed-in user.

## Eighteen minutes on Christmas Eve

SOCRadar could follow the operation because the attacker left scan results, scripts, logs and a report in a directory open to anyone.

The first scan began at 06:45 UTC. The list held 9,337 NetScaler addresses in 69 countries, and 98 of them tested as vulnerable. Of these, 94 returned a valid session cookie. By 07:03 the attacker had checked every target for several flaws, taken the sessions, started trying to plant a program with full system rights, and saved a report in Russian.

Most of the vulnerable devices were in Germany, Taiwan, Hong Kong, Austria, France, Spain, Switzerland, South Korea and the United Arab Emirates.

## What the attacker did not manage

On six gateways, the attacker went further and tried to gain full control through newer flaws, among them CVE-2026-88771. SOCRadar says this failed. We wrote about the [September attacks on those flaws](/articles/netscaler-zero-day-cve-2026-88772/) earlier.

In fewer than a dozen cases the attacker tested whether a gateway would forward requests to outside websites, and two appear to have done so. The files do not show that internal company systems were reached.

## Speed from automation

The attacker's identity is unknown. The pace, the wording of the report and traces in the code point to the possible use of an AI agent, according to SOCRadar. That is an assessment and has not been proven.

The company stresses that nothing in the operation was new. The exploits were already public. Automation simply makes it possible to try every address on a list, and since the directory was open, others could have picked up the results too.

The same day, a separate intruder [broke into the Citrix Endpoint Management cloud service](/articles/citrix-endpoint-management-breach/). The reports do not link the two events.

## Why it matters for your business

If your company uses NetScaler for remote access, ask your IT provider for the exact version and the date of the last update.

- **Update now.** The August fixes are in 14.1-73.32 and 13.1-63.21. Later flaws need newer builds, so install the latest one available.
- **End all active sessions** after the update. A stolen session can otherwise stay valid.
- **Check the logs** for sign-ins on and after December 24 that have no matching user activity.
- **If the device was unpatched until now,** treat it as possibly compromised and have it examined.
- **Do not count on being too small.** This attacker went through a list, and size played no part in it.

Source: [The Hacker News](https://thehackernews.com/2026/12/hacker-exploits-critical-citrix.html), [Rapid7](https://rapid7.com/blog/post/etr-cve-2026-19490-critical-vulnerability-affecting-citrix-netscaler-adc-and-netscaler-gateway)
