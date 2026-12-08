---
title: "NSA tells US security systems to switch to post-quantum encryption now"
description: "The agency urged immediate migration after AI companies disclosed findings that affect some encryption."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [ai-news, encryption]
date: 2026-12-16 02:00
---

The US National Security Agency has told the owners, operators and vendors of National Security Systems to "immediately accelerate the transition to post-quantum cryptography." In a press release dated 2 December, the agency said that delay exposes sensitive information, raises costs and disrupts critical mission systems.

## Why now

The NSA gave several reasons. Frontier technology companies have worked with the US government to responsibly disclose recent discoveries that affect the security of some cryptographic systems in use. The release does not name the companies or describe the findings. The same week, Anthropic said its unreleased Claude models had found a new, theoretical attack on structured lattice cryptography, the maths behind the new NIST standards ML-KEM and ML-DSA, and that it had shared drafts with the US government in mid-November.

The NSA also pointed to the long-standing quantum threat. Adversaries are already collecting encrypted data so they can decrypt it once powerful quantum computers exist. Some protections, such as firmware signatures and hardware roots of trust, are hard to change during a device's lifetime, so equipment bought without quantum-resistant protection could stay vulnerable for years or need costly replacement.

## What the NSA wants

Owners and operators must prioritise the Commercial National Security Algorithm Suite 2.0 (CNSA 2.0), the NSA's set of approved quantum-resistant algorithms. The agency lists concrete steps:

- inventory every quantum-vulnerable dependency, including public-key algorithms, digital signatures and firmware validation
- prioritise quantum-resistant firmware signatures and hardware roots of trust
- require CNSA 2.0 in new purchases and prefer validated products
- plan for fielded equipment, including hardware replacement where needed
- make sure systems have enough processing power and memory for future algorithm changes
- check whether vendors are ready and put mitigations in place now

The NSA sums up the process in three steps: inventory, assess risk, then triage and implement. No new deadlines were given beyond "immediately." A companion advisory, "Immediate Actions to Push Toward Post-Quantum," gives more detail.

## Why it matters beyond government

National Security Systems are a narrow category, but vendors that sell to the US government also sell to banks, telecoms and other companies. When the NSA tells its suppliers to move faster, products for everyone else tend to follow.

Source: [NSA](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/), 2 December 2026
