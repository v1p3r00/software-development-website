---
title: "Google studies a dozen Chinese-language phishing services"
description: "Nearly all the organizations they imitate are outside China."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Network cables plugged into a switch"
coverCredit: "Photo: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-news, security, malware]
date: 2026-05-26 17:45
---

Google's threat intelligence team has analysed a dozen active Chinese-language phishing-as-a-service (PhaaS) offerings and found that they almost never target China. Help Net Security reported on 26 May 2026 on the study by the Google Threat Intelligence Group (GTIG). Nearly all the organisations these services imitate are outside China.

## A service industry for fraud

Phishing-as-a-service means that criminals rent ready-made kits instead of building their own. The operator provides fake websites that copy banks, delivery firms or government agencies, together with tools to send messages and collect stolen data. Customers pay for access and run their own campaigns. According to Google, Telegram is a common channel for advertising these services.

## From stolen passwords to live interception

GTIG saw a clear shift in how these kits work. Older phishing simply harvested passwords for later use. The newer services intercept data in real time. Live admin panels show operators what a victim types, so one-time passcodes can be captured and used immediately, which defeats multi-factor authentication.

The operators also abuse digital wallet provisioning, adding a victim's payment card to a wallet on a device they control. To reach victims, they increasingly use RCS and iMessage, which bypass the SMS filters run by mobile carriers. Google says the goal is direct, unauthorised control of victims' financial accounts.

## Darcula and YY Lai Yu

The report highlights several services. Darcula, which Google links to a group tracked as UNC5814, has replaced fixed templates with AI-powered page generators and browser automation tools such as Puppeteer. That makes every phishing page slightly different and harder to block with simple signatures.

YY Lai Yu, first advertised in 2024, supports phishing campaigns in 119 countries and focuses heavily on Japan. It has offered more than 400 templates since late 2025. Its lures include loyalty points and rewards, electricity subsidies, public transport, payment apps, online shops and games. Its sites show a human verification screen to keep out automated scanners used by security researchers.

GTIG also observed automated phishing infrastructure aimed at the Americas, Europe, Australia and the Middle East.

## What users can do

The lures match the text messages about unpaid tolls, missed parcels or expiring reward points that many people receive. Because these kits can bypass one-time codes, the safest response to such messages is not to follow the link at all and to open the bank, carrier or shop app directly instead. Passkeys and hardware security keys, which do not rely on codes typed into a website, resist this kind of real-time interception.

Also reported by: [Google Threat Intelligence](https://cloud.google.com/blog/topics/threat-intelligence/chinese-language-phishing-services)

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/05/26/chinese-language-phishing-services/), 26 May 2026
