---
title: "FBI warns hackers are using AI agents to automate cyberattacks"
description: "The alert names ARTEX, an open-source AI penetration-testing tool, used in intrusions since October."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Work tables in the contest area of a hacker conference"
coverCredit: "Photo: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [ai-news, cybersecurity]
date: 2026-12-11 16:00
image: /articles/fbi-warns-ai-agents-automate-attacks/share.jpg
---

The FBI has warned that criminal and state-backed hackers are using AI agents to automate cyberattacks against US government agencies and private companies. The bureau's Internet Crime Complaint Center (IC3) published the alert on 5 December, under the title "Cyber Actors Use Super Intelligence to Automate Attacks Against US Government and Private Sector".

## What the FBI describes

The alert updates an earlier FBI product from 13 November about ARTEX, an open-source framework for autonomous penetration testing. The FBI calls ARTEX one example of a broader shift. Attackers have turned AI into "agentic" attacks that cover every stage, from scouting a target to stealing data.

Since at least October 2026, such campaigns have hit organisations worldwide in several critical infrastructure sectors, including government and law enforcement. The FBI lists typical signs:

- very fast decisions and rapid retries of failed requests
- immediate use of newly found passwords and keys
- chaining small misconfigurations into full administrator control
- hijacking service accounts, API tokens and other non-human identities
- hidden prompts placed in emails, invoices or tickets to trick a company's own AI tools

Observed activity includes probing of login systems, testing of Microsoft cloud sign-in flows, scripted login attempts and password spraying through proxy servers. The FBI also gives fingerprints, such as user agents containing "artex", and a long list of IP addresses, which it says should be checked before blocking because cloud addresses get reassigned.

## What organisations should do

The FBI's main recommendations are:

- reduce the attack surface by listing internet-facing systems and hiding admin interfaces behind zero-trust access
- harden identities with least privilege and regular review of service accounts
- rate-limit sensitive APIs and enforce authorisation on the server
- automate containment, such as revoking credentials, and let staff review afterwards
- replace permanent machine credentials with short-lived tokens
- stop internal AI tools that read untrusted data from making payments or changing records without human approval
- test continuously, because occasional human-paced tests miss machine-speed attacks

Victims should report incidents to their local FBI field office or at ic3.gov, with logs and other evidence.

## Why it matters

The alert follows reports that China-linked hackers likely used ARTEX to breach networks used by the CIA and FBI. It is a clear sign that US authorities now treat AI-driven attacks as a current threat, and that defenders need to respond at machine speed too.

Source: [FBI IC3](https://www.ic3.gov/PSA/2026/PSA261205), 5 December 2026
