---
title: "Kiteworks tells customers to shut down their servers"
description: "Law enforcement warned the file-sharing company of a credible and imminent cyberattack."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-news, security, vulnerabilities]
date: 2026-09-25 19:15
---

File-sharing company Kiteworks has urged its customers to shut down their servers because of an "imminent" threat of cyberattack, possibly as soon as the following weekend. The company said it acted on credible threat intelligence from law enforcement. TechCrunch reported the advisory on 25 September 2026, after a first report by Heise.

## What Kiteworks told customers

In an email to customers, Kiteworks asked them to shut down their systems before the weekend, or sooner, to "protect against any potential zero-day attacks." The message said the company could not confirm whether there were other ways to gain improper access beyond known issues.

Kiteworks CISO Frank Balonis said the company "received credible threat intelligence from law enforcement" about a threat actor that may target some customer systems. Balonis also said Kiteworks is "not aware of any compromise" of its systems and that the advisory is a precaution, not a response to a confirmed breach. All known vulnerabilities are fixed in release 9.5.1, which the company recommends all customers install.

## Open questions

Kiteworks did not say which law enforcement agency warned it or which group might be behind the threat. The FBI declined to comment, and a CISA spokesperson would not comment on the record. No CVE number or technical details have been published.

The company says it has thousands of customers in healthcare, technology, education, automotive and government. Security researcher Kevin Beaumont found at least 1,000 Kiteworks systems reachable from the internet, though TechCrunch notes this is probably more than the number of affected customers. Shutting down servers has a cost: one healthcare customer took its server offline immediately, which delayed doctors' ability to contact patients.

## A familiar target

Kiteworks was formerly known as Accellion. In 2021, before the rebrand, a vulnerability in Accellion's old file transfer appliance allowed an extortion gang to break into hundreds of organisations and steal their data. That attack was part of a wider campaign against file transfer products, which have been a repeated target for data theft and extortion because they hold sensitive documents from many companies in one place.

## What customers should do

Customers should follow the advisory, update to version 9.5.1 and review logs for unusual access. Organisations that cannot take their systems offline should at least limit access from the internet until more details are known.

Source: [TechCrunch](https://techcrunch.com/2026/09/25/kiteworks-urges-customers-to-shut-down-their-servers-amid-imminent-threat-of-cyberattack/), 25 September 2026
