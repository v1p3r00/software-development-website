---
title: "Chrome will stop trusting P-256 certificate authorities in March 2027"
description: "Sites that rely on those authorities need replacement certificates before 15 March 2027."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [ai-news, encryption]
date: 2026-12-15 04:00
---

Google Chrome will stop trusting certificate authorities whose keys use the ECDSA P-256 algorithm from 15 March 2027. After that date, visitors to websites with TLS certificates that chain to such an authority will see a full-page warning. Google announced the change on its security blog as part of a faster move to post-quantum cryptography.

## What changes

P-256, also known as secp256r1, is one of the most widely used elliptic curves on the web. Like other elliptic curve and RSA methods, it could be broken by a large enough quantum computer. Google says Chrome has worked on post-quantum cryptography for more than a decade and is now speeding up the transition "to reflect increased urgency." The post does not name a specific new finding, but the announcement came the same week that the US National Security Agency told national security system operators to move to post-quantum encryption immediately.

Google has not named the affected authorities. It says it has contacted all certificate authorities that use the affected keys.

## What site owners need to do

Google gives a short checklist:

- check whether any certificate in the site's chain was issued by a certificate authority with an ECDSA P-256 key
- if so, get a replacement certificate before 15 March 2027 from an authority that does not use such a key, ideally one that meets the CNSA 1.0 standard
- move the server's own keys away from ECDSA P-256
- turn on hybrid post-quantum key agreement, X25519MLKEM768, which combines a classic method with the new ML-KEM standard

For most sites, the hosting provider or certificate authority will handle the change, but site owners should check rather than assume.

## The next step

Replacing the key agreement protects traffic from being recorded now and decrypted later. To finish the job, the web also needs post-quantum authentication. Google plans to support Merkle Tree Certificates, a new certificate format designed for that purpose, and to make them available with certificate authorities very early next year. Interoperability testing is under way, and most other major browsers have also announced support.

## Why it matters

Chrome is used by most of the world's web users, so its trust decisions effectively set the rules for the whole web. A deadline only about three months away is short by the standards of the certificate industry and shows how much the urgency around post-quantum security has grown.

Source: [Google](https://blog.google/security/keeping-https-connections-safe-in-chrome/), 3 December 2026
