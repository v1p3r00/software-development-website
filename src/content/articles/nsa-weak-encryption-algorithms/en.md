---
title: "US agencies name the encryption algorithms most at risk after AI labs' maths findings"
description: "DSA, old Diffie-Hellman groups and pairing-based cryptography need action first. NIST also deprecates P-256 and Ed25519, with a cutoff after 2027."
cover: "/images/library/lib-us-capitol/cover.webp"
coverAlt: "The United States Capitol in Washington at dusk"
coverCredit: "Photo: Martin Falbisoner / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Capitol_at_Dusk.JPG"
tags: [it-news, security]
date: 2027-01-01 07:48
image: /articles/nsa-weak-encryption-algorithms/share.jpg
---

Five US agencies published a list on December 30, 2026 of the encryption methods most at risk from recent mathematical discoveries by American AI labs. The joint statement comes from the NSA, CISA, NIST, the Office of the Director of National Intelligence and the Office of the National Cyber Director. On the same day, NIST shortened its schedule for retiring widely used algorithms.

The agencies have not published the discoveries or described a practical attack. An earlier joint statement, from December 2, said the findings "do not present an immediate and widespread threat." According to The Hacker News, that assessment has not changed.

## Three groups to fix first

The statement says these should be "mitigated immediately" by switching to approved cryptography:

- **DSA,** an old digital signature algorithm that NIST had already disallowed
- **deprecated Diffie-Hellman groups,** such as IKE groups 22, 23 and 24, found in some older VPN settings
- **pairing-based elliptic curve cryptography,** a special type used in some advanced signature and identity systems

## Common curves need a faster move

A second group is far more widespread. It covers cryptography based on prime field elliptic curves other than P-384 and P-521. Examples are P-256, used in many website certificates, and Ed25519, a popular choice for SSH keys.

The statement calls for a quick transition here, but it does not put these curves in the most urgent group. That difference matters, because headlines can make it sound as if all elliptic curve encryption has been broken.

## The new NIST schedule

NIST updated its transition page on December 30. The main dates are:

- **Now:** curves smaller than 384 bits, including P-256 and Ed25519, are deprecated, which means NIST advises moving away from them. Classic Diffie-Hellman with older types of parameters is disallowed.
- **After December 31, 2027:** the smaller curves are disallowed. Checking existing signatures and opening data that is already protected remains permitted.
- **After December 31, 2028:** RSA and the larger curves, such as P-384, become deprecated.
- **After December 31, 2032:** public-key algorithms that a quantum computer could break are planned to be generally disallowed.

These rules bind US federal systems. Many companies and software makers elsewhere follow NIST as well, so the dates will influence products sold in Europe.

## What should replace them

NIST recommends its post-quantum standards: ML-KEM for agreeing on encryption keys, and ML-DSA or SLH-DSA for digital signatures. The institute says it "remains confident in the security of its PQC standards."

The NIST page deals with public-key algorithms. It says nothing about symmetric encryption such as AES, which protects stored files and the content of a connection once the keys are agreed.

In the UK, the National Cyber Security Centre also published a statement. Its chief executive, Richard Horne, said the US update "does not change the calculus on PQC migration." High-value and critical British systems have until January 1, 2031 to complete the priority steps.

## Why it matters for your business

Most small companies do not choose algorithms themselves. Their browser, hosting provider, VPN and cloud services do. The practical work is to find the places where old settings remain.

- **Check the VPN first.** Ask whoever manages it whether IKE groups 22, 23 or 24 are enabled, and have them turned off.
- **Look for DSA keys.** Old SSH servers, network devices and signing tools may still accept them.
- **List your certificates and keys.** Note where P-256, Ed25519 and RSA are used, who issued them and when they expire.
- **Ask suppliers for dates.** Hosting, payment and backup providers should be able to say when they will support ML-KEM and ML-DSA.
- **Do not rush a blind swap.** P-256 and Ed25519 still have a transition period. Test new settings before you change a live shop or login system, because older devices may fail to connect.

Keep software updated as well. Support for the new algorithms mostly arrives through normal updates to browsers, operating systems and servers. Never write your own encryption code to solve this.

Source: [NSA joint statement](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4687735/usg-follow-up-joint-statement-on-post-quantum-cryptography/), [NIST](https://csrc.nist.gov/projects/crypto-transitions), [The Hacker News](https://thehackernews.com/2026/12/nsa-cisa-urge-immediate-action-on-3.html)
