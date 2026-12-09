---
title: "Ethereum Foundation says the BN254 curve is no longer secure, tells Tornado Cash users to withdraw"
description: "The curve behind Tornado Cash and other SNARK systems should be treated as insecure even against classical attackers, Ethereum Foundation researchers say."
cover: "/images/library/lib-crypto/cover.webp"
coverAlt: "Bitcoin coin on a laptop keyboard"
coverCredit: "Photo: Satheesh Sankaran / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Bitcoin_on_Laptop_Keyboard.jpg"
tags: [it-news, security, cryptography, crypto]
date: 2026-12-09 07:36
---

The Ethereum Foundation has told users of the Tornado Cash privacy mixer to withdraw their funds after its researchers concluded that BN254, an elliptic curve used by many zero-knowledge proof systems, can no longer be trusted. In a blog post published on Sunday, 6 December, researchers Justin Drake and Antonio Sanso wrote that "BN254 should now be treated as insecure, including against classical, non-quantum attackers."

The warning matters because BN254 is not a niche tool. According to the post, it is relied on by "Tornado Cash and other SNARK-based systems across Ethereum and other networks."

## What the foundation says

The foundation stressed that the base Ethereum network is safe. "Ethereum L1 is not at risk. ETH and tokens held in ordinary wallets are not affected and need no action," the post said, according to Decrypt.

Tornado Cash users, however, "are recommended to calmly withdraw their funds in the coming weeks." The researchers added: "Do not panic and do not rush: withdrawal is one transaction per deposit." They advised withdrawing to wallets users control, using a fresh address for each withdrawal and never sharing the deposit note, which they called "the key to your deposit." They also warned that fake websites and fake recovery services are likely to appear.

Other privacy tools that depend on BN254, including Railgun and Privacy Pools, are also affected. Rollups, bridges and applications that use BN254 proofs were told to "re-examine their defence in depth," although the post said "most Ethereum applications remain unaffected."

The post did not explain the technical weakness or say how it was discovered.

## A busy week for cryptography

The warning landed at the end of a tense week. On Wednesday the US National Security Agency urged a faster move to post-quantum cryptography, citing discoveries privately disclosed by AI companies. On Saturday, Anthropic and OpenAI said their models had found weaknesses in "some of the cryptography that protects the internet," without naming the affected systems and while saying it was not an "immediate threat." The Ethereum Foundation did not link its BN254 finding to those announcements.

Vitalik Buterin said that "privacy is one thing that will take longer to make quantum-safe." He suggested keeping less money in quantum-vulnerable privacy protocols for now and urged Ethereum to adopt the proposal EIP-8288.

## Money is moving

Users have started to act. Crypto Briefing reported that Tornado Cash lost about 28,900 ETH in outflows after the warning, and other outlets tracked withdrawals worth tens of millions of dollars over the following days.

Tornado Cash has a complicated past. The US Treasury sanctioned it in 2022, saying it had laundered more than 7 billion dollars since 2019, including funds stolen by North Korea's Lazarus Group. Those sanctions were lifted in March 2025. Developer Roman Storm was convicted in August 2025 of conspiring to run an unlicensed money transmitting business, and a retrial on the remaining charges is scheduled for April 2027.

## What it means for you

Anyone with a Tornado Cash, Railgun or Privacy Pools deposit should follow the foundation's advice and withdraw calmly, one deposit at a time, using only the official interface or tools they trust. Ordinary ETH and token holders do not need to do anything. Developers who build on BN254 should start planning a move to other curves and watch for further guidance from the foundation.

Source: [Decrypt](https://decrypt.co/384656/tornado-cash-users-told-to-calmly-withdraw-as-ethereum-foundation-flags-bn254-flaw), [The Block](https://theblock.co/news/ecosystems/2026-12-06-ethereum-foundation-says-widely-used-cryptography-is-weak-urges-tornado-cash-users-to-withdraw-funds-450811), [Crypto Briefing](https://cryptobriefing.com/tornado-cash-28900-eth-outflows-bn254/)
