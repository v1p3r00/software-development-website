---
title: "Data of 1.1 million people exposed at Singapore's NHG Health through a feedback survey app"
description: "Intruders reached a customer system three times in August and September. Medical records were not touched, but chronic disease codes were."
cover: "/images/library/lib-health-pills/cover.webp"
coverAlt: "White tablets on a table"
coverCredit: "Photo: Mx. Granger / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Iodine_pills.jpg"
tags: [it-news, security, healthcare, data-breach]
date: 2026-12-27 07:36
image: /articles/singapore-nhg-health-breach/share.jpg
---

Intruders got into a customer database of NHG Health, a public healthcare group in Singapore, and could see personal data of about 1.1 million people. The group found the breach on December 22, 2026, during a cybersecurity check. BleepingComputer reported on it on December 24.

NHG Health serves the central and northern parts of Singapore. Its logs show that the intruders entered the system three times, in August and September, so the breach went unnoticed for about three months.

## A survey was the way in

The entry point was an application that collects patient feedback. According to the investigation, the intruders used a weakness in the application and misused a session key, which is the digital pass that keeps a user or a program signed in.

From there they reached the customer relationship management system, where the group keeps contact data. The application involves products or services from NTT, Avanade, Microsoft, Sitecore and Vercel. The report does not say whose software had the suspected flaw.

A security update was installed in October, and no further break-ins have been detected since then.

## What was exposed

- names, contact information and ages
- NRIC numbers, the national identity numbers used in Singapore
- administrative codes for chronic diseases

The last item is the most sensitive. A code is not a full medical record, but it can still suggest what illness someone lives with.

Patient medical records and financial data are stored separately and were not exposed. Investigators found no evidence that data was changed or copied out, and nobody has asked for a ransom. A lack of evidence is not proof, so people on the list should still be careful.

## The question of AI

Health Minister Ong Ye Kung linked the case to AI and called it "yet another opportunistic attack using AI tools to exploit vulnerabilities." The authorities have not said which tools were used, or confirmed that they were.

The health ministry plans more frequent security updates. It also wants to use AI itself, for penetration testing, which means trying to break into its own systems to find the weak points first.

NHG Health disabled the affected account and took its customer surveys offline. It reported the case to the Cyber Security Agency, the Personal Data Protection Commission and the police.

## Why it matters for your business

The medical systems held up. The problem was a side tool with a connection to a large database. Many companies have a similar setup, with a survey, a booking form or a newsletter tool linked to the customer list.

- List the outside tools that can read your customer data, and remove the access they do not need.
- Give a survey tool only the fields it uses. Identity numbers and health codes rarely belong there.
- Make access keys expire, and replace them regularly.
- Review access logs on a schedule. Here three visits in August and September came to light only in December.

If your data may be in the NHG system, be suspicious of messages that mention your health or identity number. The official advice is to watch for phishing and identity fraud.

Source: [BleepingComputer](https://www.bleepingcomputer.com/news/security/singapore-healthcare-data-breach-impacts-11-million-people/)
