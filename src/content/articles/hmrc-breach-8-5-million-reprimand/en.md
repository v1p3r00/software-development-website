---
title: "UK tax agency HMRC reprimanded after an unpatched 2017 flaw let hackers take 8.5 million records"
description: "HMRC knew about the WebLogic bug for months and judged the risk acceptable. The people whose names and addresses were stolen were never notified."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Cables at the back of a server"
coverCredit: "Photo: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-news, security, data-breach]
date: 2026-12-23 07:45
image: /articles/hmrc-breach-8-5-million-reprimand/share.jpg
---

The UK data protection regulator has reprimanded the tax agency HMRC over a 2023 breach in which an attacker copied the contact records of 8.5 million people. The Information Commission, still widely known as the ICO, published its decision on Friday, December 18. HMRC had known about the vulnerable server for about five months before the break-in and chose not to fix it.

## A six-year-old bug, left open

The attacker used CVE-2017-10271, a flaw in Oracle's WebLogic server software. Oracle released a patch in October 2017. The Record reports that an outside party told HMRC about the bug in March 2023.

HMRC's own policy, set in January 2023, required high-risk fixes within 30 days. The UK government's Cyber Essentials standard asks for 14 days. The agency judged the risk "acceptable" because it planned to move out of the data centre that housed the server. That move was due by December 2023, and the deadline slipped.

HMRC told the regulator that patching the old system "required a high degree of planning" and could have disrupted services for the public. The regulator concluded that the risk to personal data outweighed the cost, and that the breach "could have been avoided".

## Almost two months inside

The attacker got in on September 1, 2023 and stayed active until at least October 25, downloading data several times. HMRC did not notice. It had not scanned the affected system for vulnerabilities or run penetration tests on it before the attack, according to the regulator.

The warning came from outside. The National Cyber Security Centre alerted HMRC in January 2024, and the agency confirmed the theft on February 5. The attacker also tried to go deeper into the network with a second flaw, CVE-2020-2555, and failed.

## What was taken

The records came from HMRC's call centres. They contained:

- names and addresses
- dates and times when people contacted the agency
- a National Insurance number in at least one case

HMRC says no personal or business tax accounts were accessed. It also says it found no evidence of fraud or financial loss linked to the incident.

## Why nobody was told

HMRC never notified the 8.5 million people and does not plan to do so now. The regulator accepted that UK law did not require it, "especially given the low sensitivity of the data involved".

It added a caveat. Without a notification, people "may therefore have been unable to properly attribute any harm" to the breach. HMRC's own report to the regulator had warned that those affected "could become the target to subsequent phishing attacks".

## What HMRC says now

The agency's chief executive, John-Paul Marks, accepted the findings in full. HMRC says it dealt with the vulnerabilities in the old data centre during 2024 and strengthened its monitoring. It expects to close its remaining legacy data centres by the end of 2028.

The agency would not say who approved the decision to leave the flaw open, or whether other old systems still have unpatched holes. The attacker has not been named.

## Why it matters for your business

"We are replacing that system soon" is a common reason to postpone an update, and this case shows how it can go wrong when the replacement is late. If you accept such a risk, write down who approved it, set an end date and add temporary protection, such as removing the server from the public internet.

Check that someone looks at your old servers regularly. HMRC had a patching rule on paper, but the vulnerable machine was neither scanned nor tested. Also be careful with calls and emails that claim to come from a tax office, because a correct name and address prove nothing about the sender.

Sources: [The Record](https://therecord.media/british-tax-agency-hacked-and-never-told-victims), [SecurityWeek](https://www.securityweek.com/british-tax-agency-data-breach-impacts-8-5-million/), [HMRC statement](https://www.gov.uk/government/publications/hmrcs-response-to-the-information-commission-report/hmrcs-response-to-the-information-commission-report-on-a-2023-data-incident)
