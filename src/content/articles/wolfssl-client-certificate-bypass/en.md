---
title: "Three wolfSSL flaws let clients past certificate checks, and none has a CVE number"
description: "Researcher Abhinav Agarwal showed the bypasses with nginx. Version 5.9.6 fixes all three, but vulnerability scanners may not flag older versions."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-news, security, encryption, web]
date: 2026-12-27 07:09
image: /articles/wolfssl-client-certificate-bypass/share.jpg
---

Security researcher Abhinav Agarwal has described three ways to get past client certificate checks in wolfSSL, a library that encrypts network connections. All three are fixed, and wolfSSL 5.9.6 contains every correction. None of them has a CVE number, The Hacker News reports, so tools that look for known vulnerabilities by number may stay silent.

## What a client certificate does

On most websites only the server proves who it is. Some systems ask the visitor for proof as well, using a digital certificate installed on the device. Companies use this for internal services, for connections between servers and for access to programming interfaces.

If that check fails, a stranger can look like a trusted device. That makes these errors important even though ordinary websites do not use the feature.

## The three flaws

- **A rejected issuer stayed trusted.** A client could send its own certificate authority. The connection failed, but the server process kept trusting that authority, so the next request got through. Versions 4.2.0 to 5.9.4 are affected and the fix is in 5.9.6.
- **The server's own chain counted too widely.** Certificates that belonged to the server's own chain were also accepted as issuers of client certificates. Versions 3.11.0 to 5.9.2 are affected and the fix is in 5.9.4.
- **A resumed session skipped a proof.** When a TLS 1.3 connection was resumed, the server accepted the client's identity without proof that it held the matching key. Versions 5.2.0 to 5.9.2 are affected and the fix is in 5.9.4.

A system on 5.9.4 is therefore still open to the first problem.

## How serious it is

Agarwal proposed a severity of 9.1 out of 10 for each flaw. The Hacker News found no rating from wolfSSL in the records it reviewed.

The tests also have limits. They were done with one setup, nginx 1.28.1 with mandatory client certificates. The Hacker News found no independent confirmation and no reports of attacks. The findings say nothing about nginx built with OpenSSL.

## Why there is no CVE

A CVE number is the common label that security tools, suppliers and customers use for the same flaw. The stated policy of wolfSSL is to issue one for defects with a meaningful effect on security. It does not add numbers afterwards, once a fix is already public.

For users this creates a practical gap. The fixes are in the release notes, but an automatic report that lists only CVE numbers may not show that an update is needed.

## Why it matters for your business

Ask your developer or supplier whether any of your services or devices use wolfSSL to check client certificates. If the answer is no, these three flaws do not affect you.

If the answer is yes, take these steps:

- Find out the exact version. Do not rely on a clean vulnerability scan.
- Move to 5.9.6, or to a build that contains all three fixes.
- Rebuild programs that have the library compiled into them. Updating the system package does not change those.
- Restart the services, so that old processes are closed.

Client certificates should also not be the only barrier. A second check inside the application limits the damage if one layer fails.

Source: [The Hacker News](https://thehackernews.com/2026/12/researcher-finds-3-wolfssl-client.html)
