---
title: "Infoblox: nearly every attack capability can now be rented"
description: "Its 2026 threat report says this lowers the skill needed to run attacks."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Network cables plugged into a switch"
coverCredit: "Photo: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-news, security, malware]
date: 2026-07-31 16:15
---

Criminals can now buy or rent almost every tool they need to run a cyberattack, according to the Infoblox 2026 Threat Landscape Report. Help Net Security covered the report on 31 July 2026. Infoblox, a company that sells DNS and network security products, says this lets attackers with little skill operate at a large scale.

"Cybercrime is becoming more efficient, automated, and harder to stop," said Dr. Renee Burton, head of Infoblox Threat Intel. Burton said AI is fuelling cybercrime and that the line between financially motivated groups and state actors has become blurred.

## A market for everything

The report describes a supply chain of services that work like subscriptions. It lists pig-butchering scam operations and the marketplaces that support them, Android banking trojans and infrastructure for illegal gambling. Bulletproof hosting providers ignore abuse reports and keep criminal sites online. Residential proxy services, often hidden inside mobile apps and software kits, let attackers send their traffic through ordinary home connections.

Infoblox also looked at scams built on DCloud, a cloud platform used for fake crypto exchanges, phishing sites, wallet drainers, gambling portals and fraudulent investment sites. The group known as TeamPCP is named for compromising the security tools Trivy and KICS, the LiteLLM library and the Telnyx Python SDK in 2026.

## The cost to victims

Some of the numbers show how small tricks add up. In one Android banking-trojan chain, criminals collected one-time passwords, device fingerprints, contacts and facial biometrics to steal whole digital identities. In one fake CAPTCHA scam, a single click led to about 60 expensive international text messages, costing the victim around $30. Some victims received more than 140 browser push notifications a day. Many phishing pages were online for less than 24 hours, which makes them hard to block in time.

## Forgotten DNS records

A large part of the report is about DNS. When a company shuts down a cloud service, the CNAME record that pointed to it often stays in place. Attackers can then claim the abandoned resource, for example an Azure Web App or a GitHub Pages site, and take over a trusted subdomain to host phishing pages or malware. In Infoblox's early access programme for external attack surface management, one third of the dangling CNAME records it found were easy or trivial to take over.

The report also describes cloaking and traffic distribution systems that hide malicious pages behind trusted advertising domains and chains of redirects. Phishing pages increasingly copy a brand's look and layout instead of relying on domain names that include the company name.

## What it means

The report does not include a list of recommendations. Its findings point to a few basic steps: keep DNS records up to date when cloud resources change, know who owns each domain and subdomain, and train staff to spot fake CAPTCHA pages and push notification scams. As Infoblox sells DNS security, it has an interest in this angle, but forgotten DNS records are a widely recognised problem.

Also reported by [IT Brief Australia](https://itbrief.com.au/story/infoblox-warns-cybercrime-is-becoming-industrialised).

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/07/31/infoblox-domain-abuse-campaigns-report/), 31 July 2026
