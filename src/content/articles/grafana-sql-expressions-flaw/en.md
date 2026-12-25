---
title: "Grafana patches critical SQL Expressions flaw open to view-only users"
description: "CVE-2026-142621 scores 9.2 and can crash a Grafana server or possibly run code on it. A Viewer account is enough, and from version 13.1.0 the feature is on by default."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Cables at the back of a server"
coverCredit: "Photo: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-news, open-source, vulnerabilities]
date: 2026-12-25 07:13
image: /articles/grafana-sql-expressions-flaw/share.jpg
---

Grafana Labs has fixed a critical flaw in its popular open-source monitoring and dashboard software. CVE-2026-142621, published on 22 December 2026 with a CVSS score of 9.2, lets a user with nothing more than the read-only Viewer role crash the server and possibly run code on it. Where anonymous visitors are given the Viewer role, no account is needed at all.

## What is wrong

The bug is in SQL Expressions, a feature that runs SQL queries on the Grafana server over the results returned by data sources. Two operations can collide there, a so-called race condition, and a specially written query can corrupt the server's memory.

According to Grafana's advisory, the flaw "could be used to execute arbitrary code as the Grafana process." So far this is a warning. The Hacker News writes that nobody has publicly demonstrated code execution, and as of 22 December the US agency CISA had no record of attacks. Grafana credits OpenAI with reporting the bug.

## Who is affected

- From Grafana 13.1.0, SQL Expressions is switched on by default, so these installations are vulnerable until they are updated.
- Earlier versions are vulnerable only if the `sqlExpressions` feature toggle has been turned on.

The list of versions in the CVE record needs caution. It names only 12.1.10, 12.2.8, 12.3.6, 12.4.2 and 13.0.0 and leaves out release lines in which the feature is on by default. The Hacker News advises readers not to treat a missing version as safe.

The record names Grafana OSS and Grafana Enterprise. It says nothing about hosted services, so customers of managed Grafana should ask their provider.

A dashboard shared through an external link does not open this path by itself, because Grafana's documentation says such links do not allow arbitrary queries.

## Updates and workaround

Grafana has released fixed builds for six release lines, and the notes for each one mention CVE-2026-142621. Lines 12.1, 12.2 and 12.3 no longer receive updates and get no fix, so they need a move to a supported line. Support for 13.0 ends on 9 January 2027.

If you cannot update right away, turning the feature off prevents the problem, Grafana says. In the configuration file this means `sqlExpressions = false` in the `[feature_toggles]` section. Check first whether your panels, alerts or recording rules use SQL Expressions, because they could stop working.

The new builds fix nine vulnerabilities in total. Two others stand out: CVE-2026-130389, a cross-site scripting bug in Explore with a score of 7.6, and CVE-2026-130388, which lets an Editor gain admin rights over a dashboard and scores 7.1.

## Why it matters for your business

Grafana often has access to databases, logs and server metrics, which makes it a valuable target. Check your version and compare its release notes with the CVE number. Then look at who can sign in: remove old Viewer accounts, turn off anonymous access if you do not need it and keep the interface behind a VPN or single sign-on. A read-only account may look harmless, but with this flaw it is enough to take the monitoring down.

Sources: [The Hacker News](https://thehackernews.com/2026/12/grafana-patches-critical-sql.html), [Grafana Labs](https://grafana.com/security/security-advisories/cve-2026-142621)
