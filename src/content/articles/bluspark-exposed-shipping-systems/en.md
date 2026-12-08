---
title: "Cargo tech firm Bluspark exposed systems and plaintext passwords"
description: "Customer data was also open to the web."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-news, security, data-breach]
date: 2026-01-14 19:15
---

Bluspark Global, a New York shipping and supply chain technology company, left its systems and customer data exposed to the internet, TechCrunch reported on 14 January 2026. The flaws let anyone reach decades of shipment records and take over administrator accounts. Security researcher Eaton Zveare found them in October 2025.

## What was exposed

Bluspark's platform, Bluvoyix, is used by hundreds of large companies, including retailers, grocers and furniture makers. According to TechCrunch, the problems included:

- usernames and passwords of employees and customers stored in plaintext, including an administrator account
- an API that returned sensitive data without authentication, even though its documentation said authentication was required
- the ability to create new administrator accounts
- shipment and customer records going back decades, with admin access showing data as far back as 2007
- a contact form on the website that could be abused to send phishing emails from a real customer's domain

## Months without an answer

Bluspark did not respond to the researcher's emails, voicemails or LinkedIn messages, so the flaws were reported through the Maritime Hacking Village. TechCrunch's emails to the chief executive and senior leadership also went unanswered. After TechCrunch included part of an exposed password in a third email to chief executive Ken O'Brien, a law firm replied within hours.

Bluspark spent the following months patching. The company first said the issues were resolved, but its lawyer later said most of them had been remediated. Ming Lee, Bluspark's attorney, said the company was "confident in the steps taken to mitigate potential risk arising from the researcher's findings" and that there was "no indication of customer impact or malicious activity attributable to the issues identified by the researcher."

## Open questions

Bluspark would not say whether any shipments had been tampered with. TechCrunch also alerted a publicly traded US retailer that uses the platform, which did not respond. O'Brien did not comment.

Source: [TechCrunch](https://techcrunch.com/2026/01/14/us-cargo-tech-company-publicly-exposed-its-shipping-systems-and-customer-data-to-the-web/), 14 January 2026
