---
title: "Mixpanel discloses a new breach that affects customers"
description: "Attackers got into the analytics platform through a flaw in third-party software."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-news, security, data-breach]
date: 2026-12-05 22:45
---

Mixpanel, the product analytics company, has disclosed a new security breach in which attackers gained access to its systems and affected a subset of its customers. BleepingComputer reported the disclosure on 5 December 2026, after Mixpanel published a security update that Friday. The incident began earlier in the same week.

## How the attackers got in

Mixpanel said the issue "stemmed from a vulnerability in third-party, open-source software used by our web application." The company did not name the software or the vulnerability, and no CVE number has been published. It declined to answer BleepingComputer's questions about the flaw.

The company also did not say whether any data was stolen, or how many customers were affected.

## What Mixpanel changed

According to the disclosure, Mixpanel patched the vulnerability and blocked the attackers' access. It then took a series of steps that will be felt by customers:

- all users were signed out and internal credentials were rotated
- project API secret authentication was disabled for the export and query APIs, which now accept only service accounts
- OAuth access for third-party applications was revoked
- cached content was purged

Affected customers were notified directly. Mixpanel warned them to watch for phishing emails that ask for credentials or payment, a common follow-up after a breach becomes public.

## A second incident in about a year

This is not Mixpanel's first breach. In November 2025 an SMS phishing attack led to a breach that affected several of its customers, including OpenAI and CoinTracker. In December 2025 the ShinyHunters extortion gang used historical analytics data, which it said came from Mixpanel, to extort PornHub. Mixpanel disputed that this data was taken in the November breach.

## What customers should do

Teams that use Mixpanel will need to sign in again, move any scripts that used project API secrets to service accounts, and reconnect third-party apps that relied on OAuth. They should also check their own logs for unusual exports from the period of the incident. Because analytics tools hold behavioural data about end users, a breach at such a vendor can reach far beyond its direct customers. Until Mixpanel says what, if anything, was taken, customers have to plan for the worst case.

Source: [BleepingComputer](https://www.bleepingcomputer.com/news/security/mixpanel-discloses-new-security-breach-impacting-customers/), 5 December 2026
