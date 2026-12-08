---
title: "Mandiant releases AuraInspector to audit Salesforce access"
description: "The open source tool checks Experience Cloud apps for misconfigurations."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Set of rake lock picks"
coverCredit: "Photo: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-news, security, open-source, tools]
date: 2026-01-13 15:45
---

Google and its Mandiant threat intelligence unit have released AuraInspector, a free open source tool for finding data exposure in Salesforce Experience Cloud applications. Help Net Security reported the release on 13 January 2026.

## Why the Aura framework

Salesforce Experience Cloud lets companies build portals and websites for customers, partners and the public on top of their Salesforce data. Many of these sites use the Aura framework, whose components fetch records from Salesforce and display them to users. In some deployments, those users include external or unauthenticated visitors.

Salesforce's permission structures make it hard to check at scale which records each type of user can actually reach. A small misconfiguration can let an outsider pull far more data than intended. Mandiant's consultants wrote that "the Aura endpoint is one of the most commonly targeted endpoints in Salesforce Experience Cloud applications".

## What the tool does

AuraInspector is a command line tool that audits data access paths in Experience Cloud applications. It:

- queries Aura endpoints and analyses the responses for signs of excessive data exposure
- checks record list components, object permissions and self-registration settings that affect what data users receive
- tests query patterns such as sorting and pagination, which can retrieve larger datasets when permissions allow it
- automates these checks and presents the results for review

The goal is to give Salesforce administrators and security teams a way to find exposed data before attackers do, without checking each component by hand.

## Where to get it

AuraInspector is available for free on GitHub at github.com/google/aura-inspector. It is intended for organisations to test their own Salesforce environments.

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/01/13/aurainspector-open-source-tool-salesforce-aura/), 13 January 2026
