---
title: "NIST sets a roadmap to retire quantum-vulnerable encryption"
description: "Report NIST IR 8547 gives earlier deadlines for some sensitive federal systems."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Teams at a capture-the-flag hacking contest at DEF CON"
coverCredit: "Photo: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-news, security, government]
date: 2026-10-28 07:45
---

The US National Institute of Standards and Technology (NIST) has published a roadmap for moving to post-quantum cryptography. The document, NIST IR 8547 "Transition to Post-Quantum Cryptography Standards", sets out which public-key methods will be retired and when. Help Net Security reported on it on 28 October 2026.

## Why a migration is needed

Most encryption on the internet today relies on public-key methods such as RSA and elliptic curve cryptography. A large enough quantum computer could break them. Such a machine does not exist yet, but attackers can already store encrypted traffic and decrypt it later, an approach known as "harvest now, decrypt later". NIST published its first post-quantum encryption standards in August 2024, and the new roadmap explains how to get from today's algorithms to those standards.

## The key dates

NIST plans to deprecate quantum-vulnerable public-key cryptography after 2030 and disallow it after 2035. Deprecated methods may still be used after 2030, but at the data owner's risk. The roadmap notes that earlier cryptographic transitions took 10 to 20 years, which is why NIST wants work to start now.

For US federal agencies, other deadlines apply on top of that:

- National Security Memorandum 10 sets 2035 as the target for completing the federal migration
- under Executive Order 14412 and OMB memo M-26-15, high-value and high-impact systems need quantum-resistant key establishment by 31 December 2030 and quantum-resistant digital signatures by 31 December 2031
- agencies must support TLS 1.3 by 2 January 2030

## What organisations should do

The roadmap asks organisations to find where they use cryptography, plan the changes and start deploying products that support post-quantum algorithms. Systems that protect data which must stay confidential for a long time should come first. Systems that cannot support the new algorithms should be scheduled for replacement or shut down. NIST's National Cybersecurity Center of Excellence is building practical migration guides.

Dustin Moody, the NIST mathematician who leads the post-quantum standardisation project, said: "We lay out how certain encryption algorithms people are using today will get phased out." Moody also stressed flexibility: "We understand there's not one strategy that fits all use cases."

## What it means

For companies outside government, the NIST dates are not legally binding, but suppliers to the US government and many standards bodies follow them. The full document is available from [NIST](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf).

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/10/28/nist-post-quantum-cryptography-migration-roadmap/), 28 October 2026
