---
title: "Oracle24Shell: Oracle patches 24-year-old database flaw that lets attackers run commands without a password"
description: "CVE-2026-127507 in Oracle XML DB scores 9.8 and dates back to Oracle Database 9.2.0.1 from 2002. Fixes arrived in the December 2026 patch update."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Set of rake lock picks"
coverCredit: "Photo: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-news, security, databases, oracle]
date: 2026-12-18 07:48
image: /articles/oracle24shell-database-flaw/share.jpg
---

Oracle has fixed a critical remote code execution flaw in Oracle Database that sat in the code for 24 years. The bug, tracked as CVE-2026-127507 and nicknamed Oracle24Shell by the researchers at Xint who found it, carries a CVSS score of 9.8 and needs no database username or password to exploit. The fix shipped in Oracle's December 2026 Critical Security Patch Update this week, as reported by The Register and BleepingComputer.

## Where the bug lives

The flaw is in Oracle XML DB (XDB), the part of the database that handles XML data and web-style access over HTTP and WebDAV. According to BleepingComputer, a malformed HTTP Authorization header triggers an integer underflow caused by faulty parsing, which leads to an out-of-bounds memory write. Because this happens while the request is being authenticated, an attacker can corrupt memory before any credentials are checked.

Xint traced the code back to Oracle Database 9.2.0.1, released in 2002, and found it still present in Oracle Database Free 23.26.3. The name refers to those 24 years. The researchers told The Register that XDB is a relatively neglected component and that most security research on Oracle Database has focused on its core functions.

## How exploitation works

Per Xint, an attacker needs network access to the database listener and the XDB service name, but no valid account. BleepingComputer notes that the component is reachable in default configurations over TCP ports 8080 or 1521, and that Oracle Database Free uses a predictable default service name. Researcher Taisic Yun of Xint demonstrated arbitrary operating system command execution as the "oracle" account on a default Oracle Database Free 23.26.3 install on x86-64 Linux. That account is not root, but it can read and modify database files.

Oracle describes the issue as "easily exploitable" and says it can lead to takeover of the XML Database. At the time of reporting, no working public proof-of-concept was in circulation, and Xint's demo covered only the latest release branch.

## Versions and fixes

The affected supported releases are 19.3 to 19.32, 21.3 to 21.24 and 23.4.0 to 23.26.3. The fixed versions are 19.33 and 23.26.4, and a December 2026 patch is available for the 21.x branch. Older, long-retired releases are also a concern given the age of the code, but Oracle does not routinely test unsupported versions and advises those customers to upgrade.

The flaw was reported to Oracle through Trend Micro's Zero Day Initiative on 28 October. The December update containing the fix included 305 new security patches across Oracle's product range.

## Reactions

NHS England assessed future exploitation as likely and told affected organisations to apply the patches within 72 hours. Xint warned that as AI-driven offence and defence improve, particularly with open-weight models, "attacks targeting vulnerabilities in overlooked auxiliary features are expected to increase" over the next three to six months. The Register said it had asked Oracle for comment.

## Why it matters for your business

- Find every Oracle Database instance, including test and forgotten servers, and check its version against the fixed releases.
- Patch 19.x to 19.33, 23.x to 23.26.4, and apply the December update on 21.x.
- If patching must wait, restrict TCP 1521 to trusted clients and disable or block XDB HTTP access you do not use. Oracle cautions that limiting network access can break some applications, so test first.
- Plan migrations for any unsupported release still in production, since those will not get a fix.

Source: [The Register](https://www.theregister.com/security/2026/12/17/oracle-squashes-critical-database-bug-thats-been-lurking-since-2002/5317373), [BleepingComputer](https://www.bleepingcomputer.com/news/security/24-year-old-oracle24shell-database-flaw-lets-remote-hackers-run-commands/)
