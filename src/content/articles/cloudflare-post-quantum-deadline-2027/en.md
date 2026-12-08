---
title: "Cloudflare moves its full post-quantum deadline up to 2027"
description: "Cloudflare now plans full post-quantum coverage two years earlier than before."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [ai-news, encryption]
date: 2026-12-14 06:00
---

Cloudflare will make its whole network fully post-quantum by 2027, two years earlier than its previous target of 2029. The company announced the new deadline on its blog on 3 December. Encryption is already largely done: about 73% of human connections to Cloudflare use post-quantum key agreement. The remaining work is authentication.

## Why the deadline moved

Cloudflare gives three reasons. Quantum computers are improving, AI is speeding up research in the field, and US agencies have changed their tone. Cloudflare cites a joint statement by the NSA, CISA and the White House Office of the National Cyber Director, which says recent discoveries "impact the security of some cryptography currently in use" but "do not present an immediate and widespread threat".

A large enough quantum computer could break the RSA and elliptic-curve cryptography that protects most internet traffic today. Encrypted data can be recorded now and decrypted later, which is why Cloudflare switched on post-quantum encryption first. Forged signatures are a later threat, but replacing certificates across the internet takes years.

## The timeline

Cloudflare published a step-by-step plan:

- 2026: its internal certificate authority moves to post-quantum algorithms
- first quarter of 2027: Merkle Tree Certificates, a new, more compact certificate format, offered free to customers
- second quarter of 2027: post-quantum authentication for JSON Web Tokens, TLS and SSH
- by the end of 2027: everything covered, with vendors that connect to Cloudflare expected to support it

## What customers need to do

Most customers need to do nothing. Post-quantum encryption has been on by default for visitors since 2022, and Cloudflare says the upgrade comes at no extra cost. For the connection between Cloudflare and a customer's own servers, Cloudflare Tunnel is one way to get post-quantum protection without changing the origin's software.

## Background

Cloudflare began working on post-quantum cryptography in 2016 and was among the first large networks to deploy it widely. Browsers such as Chrome and Firefox support the hybrid key agreement that makes the 73% figure possible. Authentication is harder, because post-quantum signatures are much larger than today's, which is why Cloudflare is backing Merkle Tree Certificates to keep handshakes small.

Source: [Cloudflare](https://blog.cloudflare.com/project-quantum-leap/), 3 December 2026
