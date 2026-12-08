---
title: "McKesson discloses a breach as ShinyHunters claims 284 million patient records"
description: "The healthcare company detected the intrusion on 25 August."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-news, security, data-breach, medicine]
date: 2026-08-31 15:15
---

McKesson, one of the largest healthcare distribution companies in the United States, has disclosed a data breach. The ShinyHunters extortion group claims to have stolen about 1 TB of data, including 284 million records with patient information. Help Net Security reported the disclosure on 31 August 2026.

## What McKesson said

In a filing with the US Securities and Exchange Commission, McKesson said it detected the intrusion on 25 August 2026. Attackers gained unauthorised access to certain third-party applications and took data related to a subset of customers in its Oncology & Multispecialty and Medical-Surgical business units. The company said the investigation "is in its early stages" and that it has not determined whether the incident is material to its finances or operations. Customers may see occasional service problems that could be linked to the incident.

Francisco Fraga, McKesson's executive vice president and chief information and technology officer, said: "Based on the information currently available, we do not believe any action is required by our customers." McKesson is not disconnecting systems and will "continue to monitor our environment closely." It did not say who was behind the attack or how much data was taken.

## What ShinyHunters claims

ShinyHunters told BleepingComputer that it called McKesson employees in voice phishing (vishing) attacks and used stolen credentials to take over Okta single sign-on accounts. From there, the group says, it reached McKesson's Salesforce and Snowflake environments and pulled about 1 TB of data over four days.

The 284 million figure refers to database rows, not individual patients. According to the group, the data includes names, addresses, birth dates, Social Security numbers, patient IDs, Medicaid details, medical record numbers, medication and allergy information and physician details, plus internal Salesforce records and employee data. After finishing on 25 August, the group says it demanded $55,236,150 and gave McKesson 72 hours to respond, and that McKesson never answered. These claims have not been independently verified.

## A familiar pattern

ShinyHunters has carried out a long series of attacks on companies through their Salesforce and cloud accounts, often starting with phone calls to staff. Help Net Security notes recent healthcare incidents at Boston Scientific, iRhythm and Stryker.

## Why it matters

Healthcare data is among the most sensitive personal data, and it cannot be changed like a password. If the claims are accurate, patients of many clinics could be affected, even though McKesson itself is a distributor. The case also shows that single sign-on is only as strong as the people who can be talked into giving up their credentials.

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/08/31/healthcare-company-mckesson-data-breach/), 31 August 2026
