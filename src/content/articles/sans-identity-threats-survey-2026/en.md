---
title: "55% of organisations had an identity-related breach last year"
description: "The figure comes from the 2026 SANS identity threats survey."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "CCTV cameras on the edge of a roof"
coverCredit: "Photo: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-news, security, identity]
date: 2026-03-31 17:15
---

More than half of organisations suffered an identity-related compromise in the past year, according to the 2026 SANS Identity Threats and Defenses Survey. The report, sponsored by the credential security company Enzoic, was presented on 31 March 2026. Its main message is that companies have bought identity security tools but still struggle to stop attackers who log in with valid credentials.

## Key numbers

According to the survey:

- 55% of organisations had an identity-related compromise in the past year.
- 85% have deployed identity security solutions.
- 68% detect identity attacks within 24 hours, but only 55% can contain them in that time.

The most common attack techniques were credential phishing (35%), compromised browsers (27%), MFA fatigue (26%) and the abuse of access tokens (23%). MFA fatigue means flooding a user with login approval requests until the person taps "approve" by mistake or to make them stop.

## Detection is not the problem

The figures point to a gap between noticing an attack and stopping it. Enzoic sums up the SANS findings: "organizations have built the sensors, but not the operational muscle to respond fast enough." A team that sees a suspicious login but needs more than a day to lock the account gives an attacker time to move through the network, collect data or set up persistent access.

## Valid credentials look legitimate

Identity attacks are hard to spot because the attacker uses a real user name and password, or a stolen session token. To security tools, such a login looks like normal activity and often triggers no alert. Enzoic's summary adds that exposed credentials often remain valid long after they leak, so rotating passwords on a fixed schedule is not enough.

## What the report recommends

Based on the findings, Enzoic recommends:

- continuously checking whether employee credentials appear in known leaks
- blocking passwords that are already known to be compromised
- relying less on long-lived credentials and tokens

## Why it matters

Identity has become the main entry point for attackers, as phishing kits, info-stealer malware and token theft make stolen logins easy to obtain. The SANS survey suggests that more tools alone will not change that. Faster response and less reliance on reusable secrets are what close the gap. As the report is sponsored by a vendor of credential monitoring, readers should weigh the recommendations with that in mind.
Also reported by: [Enzoic blog](https://www.enzoic.com/blog/2026-sans-identity-threats-report-why-attacks-still-work/)

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/03/31/enzoic-2026-sans-identity-threats-defenses-survey/), 31 March 2026
