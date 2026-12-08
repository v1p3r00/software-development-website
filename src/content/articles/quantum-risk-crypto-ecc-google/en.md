---
title: "Google research says breaking elliptic curve crypto may take fewer qubits"
description: "Crypto projects may have less time to prepare for quantum attacks."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "CCTV cameras on the edge of a roof"
coverCredit: "Photo: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-news, security, cryptography, crypto]
date: 2026-04-01 02:15
---

A future quantum computer could break the cryptography that protects Bitcoin, Ethereum and most other blockchains with fewer resources than previously thought. That is the conclusion of a whitepaper from Google Quantum AI researchers, reported by Help Net Security on 31 March 2026. In the most worrying scenario, a private key could be recovered in about nine minutes, within the time it takes to confirm a transaction.

## What the researchers found

Most blockchains secure wallets with elliptic curve cryptography. Its strength rests on the elliptic curve discrete logarithm problem, which a large quantum computer running Shor's algorithm could solve. According to the paper, breaking it for the widely used parameters could take "roughly 1200 to 1450 logical qubits and tens of millions of quantum gate operations." That is lower than earlier estimates.

With such a machine, the researchers estimate that deriving a private key would take under half an hour, and in some scenarios as little as nine minutes. No quantum computer of that size exists today. Logical qubits are error-corrected units that each require many physical qubits.

## Three ways to attack

The paper describes three types of attack:

- On-spend: when a user broadcasts a transaction, the public key becomes visible. An attacker derives the private key before confirmation and submits a competing transaction.
- At-rest: the attacker targets public keys that have been visible for a long time, for example on reused addresses or dormant wallets.
- On-setup: weak protocol parameters are used to create reusable backdoors.

Fast hardware such as superconducting or photonic machines could carry out the on-spend attack during a live transaction. Slower machines would more likely target keys that have been exposed for a long time.

## Responsible disclosure

The team says it discussed the findings with the US government. Instead of publishing a step-by-step method, it used a zero-knowledge proof to show that the vulnerabilities are real without giving attackers a roadmap.

## What should happen now

The researchers urge the crypto community to act "before this is possible," including "transitioning blockchains to post-quantum cryptography (PQC), which is resistant to quantum attacks." Help Net Security notes that the switch is technically possible but complex and slow, especially for decentralised networks where changes need broad agreement. Google has set its own target of migrating to post-quantum cryptography by 2029.

## Why it matters

Coins in old or reused addresses cannot be protected after the fact if their public keys are already visible. The shorter the estimated path to a working attack, the less time blockchains have to agree on and roll out new signature schemes.

Related: [Google Research blog post](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) and the [whitepaper (PDF)](https://quantumai.google/static/site-assets/downloads/cryptocurrency-whitepaper.pdf).

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/03/31/quantum-computers-cryptocurrency-risks-google-research/), 31 March 2026
