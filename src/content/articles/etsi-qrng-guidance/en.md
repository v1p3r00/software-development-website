---
title: "ETSI publishes guidance on quantum random number generators"
description: "Report TR 104 171 covers device and system weaknesses that can make their output less secure."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Close-up of an electronic circuit board"
coverCredit: "Photo: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-news, security, science]
date: 2026-09-28 07:15
---

The European standards body ETSI has published guidance on building and evaluating quantum random number generators (QRNGs), with a warning that their output can pass statistical tests and still give attackers clues about future numbers. The technical report, ETSI TR 104 171, looks at weaknesses in the devices and the systems around them. Help Net Security reported on it on 28 September 2026.

## Why random numbers matter

Encryption keys, session tokens and many security protocols depend on numbers that an attacker cannot predict. QRNGs draw their randomness from quantum effects rather than from deterministic algorithms, which in theory makes their output impossible to predict. In practice, ETSI says, the security of a QRNG depends on much more than the quantum source itself.

Mark Pecen, chair of ETSI's quantum technical committee, summed up the report's message: "secure randomness rests on the integrity of the entire implementation."

## Passing tests is not enough

The report follows random numbers from the source to the application. It covers how manufacturers verify the source, process raw output and check for faults while the device runs. It also deals with physical tampering, information leaks and connections to other systems. A key point is that numbers can pass the usual statistical tests and still leak information. Evaluating a QRNG therefore requires understanding the device, its surrounding components and the conditions it runs in.

ETSI also points to a newer risk. AI could help attackers find patterns in noise from sensors, power supplies or signal processing, or link power use and electromagnetic emissions to the output.

## Recommendations

The report recommends shielding sensitive hardware, processing raw output reliably, checking for unexpected patterns and monitoring for faults or interference. For regulated or high-security uses it describes an approach it calls "entropy zero trust": the source is verified and monitored throughout operation, with hardware and software protections, secure connections and separate safeguards on shared systems. Devices should log when numbers were generated, which software was running and how output can be traced.

ETSI also calls for a consistent way to compare QRNGs on security features, speed, power use, size and ease of integration. According to The Quantum Insider, the report lists stronger security certification models as a future standardisation priority.

## Why it matters

QRNGs are increasingly sold as part of quantum-safe security products, often with strong marketing claims. ETSI's report gives buyers and evaluators a list of practical questions to ask beyond the word "quantum," and gives manufacturers a reference for what a secure implementation should include.

Also reported by: [The Quantum Insider](https://thequantuminsider.com/2026/09/24/etsi-guidance-secure-quantum-random-number-generators/)

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/09/28/quantum-random-number-generator-qrng-guidance/), 28 September 2026
