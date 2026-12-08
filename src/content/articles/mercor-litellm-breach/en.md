---
title: "Mercor hit by attack tied to compromised LiteLLM project"
description: "An extortion group claimed it stole data from the AI hiring startup."
cover: "/images/library/lib-security-cctv/cover.webp"
coverAlt: "Surveillance camera on a pole"
coverCredit: "Photo: Holzklöppel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Surveillance_camera_in_K%C3%B6nigsdorf.jpg"
tags: [it-news, security, supply-chain, ai]
date: 2026-04-01 05:45
---

Mercor, an AI recruiting startup valued at $10 billion, has confirmed a security incident linked to the supply chain attack on LiteLLM, a popular open-source AI gateway. The company told TechCrunch on 31 March 2026 that it was "one of thousands of companies" hit by the compromise, which has been tied to the hacking group TeamPCP.

## Who Mercor is

Founded in 2023, Mercor hires domain experts such as scientists, doctors and lawyers, many of them in India, to help train AI models for companies including OpenAI and Anthropic. The company says it handles more than $2 million in payouts to contractors every day. It reached its $10 billion valuation after a $350 million Series C round led by Felicis Ventures in October 2025.

## What the company says

Mercor spokesperson Heidi Hagberg said the company had "moved promptly" to contain and fix the incident. "We are conducting a thorough investigation supported by leading third-party forensics experts," Hagberg said. "We will continue to communicate with our customers and contractors directly as appropriate."

Hagberg would not say whether customer or contractor data had been accessed, copied or misused.

## Lapsus$ claims a data theft

The extortion group Lapsus$ separately claimed on its leak site that it had obtained Mercor data. A sample reviewed by TechCrunch referenced Slack data and what appeared to be ticketing data, along with two videos said to show conversations between Mercor's AI systems and contractors on its platform. Mercor did not say whether the incident is connected to the Lapsus$ claims, and it is not clear how the group obtained data from TeamPCP's attack.

## How LiteLLM was compromised

LiteLLM is an open-source project from a Y Combinator-backed startup. It sits between applications and AI providers and is downloaded millions of times a day, according to the security firm Snyk. On 24 March TeamPCP uploaded two poisoned versions, 1.82.7 and 1.82.8, to the Python Package Index, Help Net Security reported. They contained a credential stealer and a malware dropper and were removed within hours.

Because the gateway handles API keys and environment variables, the malicious versions could harvest secrets without breaking into the AI providers themselves. The attack followed the same pattern TeamPCP had used days earlier against Aqua's Trivy scanner and Checkmarx tools. Security firms advised anyone who installed the bad versions to remove them and rotate all exposed credentials, including SSH keys, cloud tokens and CI/CD secrets.

## Why it matters

The Mercor case shows how a single poisoned open-source package can reach deep into well-funded companies. After the incident, LiteLLM also switched its compliance provider from Delve to Vanta, TechCrunch reported.
Also reported by: [Help Net Security](https://www.helpnetsecurity.com/2026/03/25/teampcp-supply-chain-attacks/)

Source: [TechCrunch](https://techcrunch.com/2026/03/31/mercor-says-it-was-hit-by-cyberattack-tied-to-compromise-of-open-source-litellm-project/), 1 April 2026
