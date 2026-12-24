---
title: "Japanese insurer Sompo warns that up to 27.57 million customer records may have leaked"
description: "Attackers reached a survey system run by a contractor on December 4. Sompo says bank, card and national ID data were not exposed and sees no misuse so far."
cover: "/images/library/lib-business-office-2/cover.webp"
coverAlt: "Office worker at a desk in a quiet office"
coverCredit: "Photo: Jadon Barnes xjadonx / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lone_office_worker_(Unsplash).jpg"
tags: [it-news, security, data-breach]
date: 2026-12-24 07:33
image: /articles/sompo-breach-27-million-records/share.jpg
---

Sompo Japan Insurance has warned that a cyberattack on one of its contractors may have exposed up to 27.57 million records. The company published the figure on December 21 in its second report about the case, and BleepingComputer covered it a day later.

The attackers did not break into Sompo's own network, according to the insurer. They reached servers of Scala Communications, which runs a survey system called "i-entry" for the company.

## What happened

The unauthorized access took place on December 4 and lasted from about 3:28 a.m. to 6:11 p.m. Japanese time, the technology site SmartScope writes, based on Sompo's reports. Scala then blocked the route the attackers had used. Sompo made its first announcement on December 7.

It is the second incident at the same contractor within months. In October, a breach of Scala's "i-ask" customer inquiry system was announced. Sompo treats the two cases separately.

## What the records contain

Sompo divides the data that may have leaked into groups:

- up to 11.62 million records with name, contact details, date of birth and policy number
- up to 2.39 million with name, contact details and policy number
- up to 2.28 million with the name, contact details and policy number of an insured person
- up to 960,000 free-text survey answers, some of which may include health information
- up to 620,000 with an unknown policy number
- up to 9.7 million that identify nobody without Sompo's own database, for example a policy number alone
- up to 3,000 with other combinations

The total is not a number of people. SmartScope points out that the groups overlap, and Sompo is still matching the data. The company has not said how many individuals are affected.

Bank account numbers, payment cards and Japan's My Number national IDs are not among the exposed data, Sompo says. Its investigation has found no sign that the records were published or misused. No ransomware group had claimed the attack when BleepingComputer published its article.

## Who may be affected

The survey system was used for several purposes, including questionnaires after signing a policy or making a claim, car insurance campaigns and forms for cancelling online services. Employees, former employees and agencies may also be affected, because staff surveys ran on it too.

Sompo will notify people directly once it has identified them. The investigation is still going on.

## Why it matters for your business

Sompo's own systems held, and the company still has to explain a possible leak of millions of records. A survey tool looks harmless next to a customer database, but it can end up storing the same names, birth dates and policy numbers.

A few checks are worth doing in any company:

- List every outside service that stores customer data, including form, survey, newsletter and booking tools.
- Ask for less. A satisfaction survey rarely needs a date of birth.
- Delete old answers. Set a date after which responses are removed, and check that the provider really does it.
- Be careful with free-text fields. People write things in them that you never asked for, including health details.
- Read the contract. It should say how quickly the provider must report an incident and who informs the customers.

If you are a Sompo customer, be suspicious of calls and emails that mention your name or policy. Do not open links in them, and contact the insurer's support desk through its official website.

Sources: [BleepingComputer](https://www.bleepingcomputer.com/news/security/insurance-giant-sompo-warns-of-breach-exposing-276-million-records/), [SmartScope](https://smartscope.blog/en/blog/sompo-japan-i-entry-data-breach-no-bank-2026/)
