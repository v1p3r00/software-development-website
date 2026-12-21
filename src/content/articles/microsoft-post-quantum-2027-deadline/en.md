---
title: "Microsoft pulls its post-quantum deadline forward to the end of 2027 and joins the PQC Alliance"
description: "Microsoft now wants critical products on hybrid post-quantum cryptography by end of 2027 instead of 2029, citing AI driven risk, and joins a Linux Foundation alliance."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Network cables plugged into a switch"
coverCredit: "Photo: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-news, security, cryptography]
date: 2026-12-21 07:41
image: /articles/microsoft-post-quantum-2027-deadline/share.jpg
---

Microsoft will move its critical products and services to hybrid post-quantum cryptography by the end of 2027, two years earlier than its previous target of 2029. Mark Russinovich announced the change in a Microsoft Security blog post on December 18. At the same time, Microsoft is joining the Post-Quantum Cryptography Alliance (PQCA), a project run by the Linux Foundation, and has signed a joint statement with other large technology companies backing faster adoption of quantum resistant encryption.

## Why the timeline moved

Post-quantum cryptography (PQC) refers to encryption methods designed to resist attacks from future quantum computers, which could break much of today's public key cryptography. Until now, the industry has treated that threat as a question of when such machines will be large enough.

Microsoft's argument is now partly about AI. According to Windows Report, the company says AI could help find weaknesses in the mathematics behind classical cryptography, and it points to reports of OpenAI and Anthropic models finding such weaknesses. Microsoft also cites "harvest now, decrypt later" attacks, where adversaries collect encrypted data today and wait until they can decrypt it. The company stresses that existing encryption is not suddenly broken.

Russinovich called the move "one of the most consequential security transitions our industry has faced", CyberScoop reports.

## Hybrid cryptography and agility

Microsoft plans to use hybrid cryptography, running classical and post-quantum algorithms side by side. If one of the two turns out to be weak, the other still protects the connection or the data. The company says this approach also makes it easier to adopt new algorithms as standards change.

That idea of changing algorithms quickly is the reason for joining the PQCA. Microsoft wants to work with the alliance on cryptographic agility, an industry standard way to swap algorithms through configuration updates instead of rewriting applications.

The joint statement on faster adoption is backed by Amazon, Anthropic, Apple, Cloudflare, Google, Meta, OpenAI and Oracle along with Microsoft, CyberScoop writes.

## New tools for customers

Microsoft is also preparing tools to help customers find what needs to change. New PQC readiness features in Microsoft Security Exposure Management and Microsoft Perception are planned for early 2027, according to Windows Report. They will build an inventory of certificates, algorithms, libraries and dependencies, flag vulnerable systems and help prioritize fixes. For developers, a tool called MDASH will report cryptographic risks as GitHub code scanning alerts.

The company recommends that organizations keep systems updated, map their cryptographic dependencies, adopt hybrid implementations based on PQC standards and isolate systems that cannot be upgraded in time. Microsoft says it will publish more details and a roadmap in late January 2027.

Others are moving too. CyberScoop notes that the US federal government has brought its own PQC target forward from 2035 to 2030, that NIST plans a faster timeline for retiring older encryption, and that Google and Cloudflare have set similar or shorter migration schedules.

## Why it matters for your business

When a major vendor brings its deadline forward by two years, suppliers, auditors and regulators tend to follow. Companies that use Microsoft products will receive post-quantum protection in many places through updates, but their own applications, devices and partner connections will not change automatically. The practical first step is an inventory: where your company uses encryption, which libraries and certificates it relies on and which systems handle data that must stay confidential for many years. Systems that cannot be updated, such as old industrial or embedded devices, need a plan for isolation or replacement.

Source: [CyberScoop](https://cyberscoop.com/microsoft-accelerates-post-quantum-cryptography-2027-linux-foundation/), [Windows Report](https://windowsreport.com/microsoft-moves-post-quantum-cryptography-deadline-from-2029-to-2027/)
