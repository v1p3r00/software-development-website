---
title: "AI-assisted attack hit bank connections linked to over 50 Chinese payment firms, Caixin reports"
description: "Attackers reportedly entered through companies' accounting systems and sent transfer orders to banks. The latest wave came on Christmas Eve, with one confirmed loss."
cover: "/images/library/lib-business-stock-2/cover.webp"
coverAlt: "Trading floor of the Frankfurt Stock Exchange"
coverCredit: "Photo: Ank Kumar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Frankfurt_Stock_Exchange_(Ank_Kumar,_Infosys)_01.jpg"
tags: [it-news, security, fintech]
date: 2026-12-28 07:44
image: /articles/china-payment-firms-ai-attack/share.jpg
---

Hackers used AI tools to attack accounts with direct bank connections at more than 50 third-party payment firms in China, the financial magazine Caixin reported on December 26. The latest wave came on the night of December 24. Money was transferred out of some company accounts, and one source quoted by Caixin put the amount at several million yuan, which equals several hundred thousand dollars.

The details come from Caixin and its unnamed sources. TechCrunch and Reuters have passed on the report. The names of the affected firms have not been published.

## How the attack worked

Large companies often link their internal systems directly to their bank. An invoice approved in the accounting software then becomes a payment order without anyone logging in to online banking. In China this service is called a direct bank-enterprise connection.

According to Caixin, the attackers went for the company side of this link:

- They used vulnerabilities to get into the companies' ERP software, which handles accounting and purchasing, and into office systems.
- They changed code in those systems.
- They sent transfer instructions to the banks, which looked like orders from the company.

Most of the interfaces involved run on software from Kingdee and Yonyou, two big Chinese suppliers of ERP systems. That does not prove a flaw in their products. TechCrunch notes that it is unclear what role software vulnerabilities played and which AI tools the attackers used.

## The weak point was a middleman

One company is known to have lost money. Its connection was supplied by an agent of a payment firm in Shanghai, which Caixin describes as a "fourth-party" institution. These are intermediaries that stand between the payment firm and the customer.

A source at UnionPay confirmed to Caixin that the interface of a fourth-party institution was breached. The source added that direct transactions do not pass through UnionPay, because they go straight between the company and its bank.

Licensed payment firms must meet the same security level as banks, an industry source told the magazine. For the fourth parties, the situation is less clear.

## Part of a wider wave

Caixin calls it the first such case in mainland China since a global rise in AI-supported attacks on financial systems began in late September. Chinese financial authorities have reportedly called for stronger protection.

Other countries in the region also reported incidents around Christmas. South Korea's customs service disclosed [a suspected AI-linked attack](/articles/south-korea-customs-ai-hack/) that may affect about 860,000 travelers. In Singapore, [an intrusion at NHG Health](/articles/singapore-nhg-health-breach/) exposed the data of roughly 1.1 million people. There is no published evidence that these cases are connected.

## Why it matters for your business

Companies in Europe also link accounting software to banks, through an API or automatic file exchange. The same path could be misused anywhere, with or without AI.

- **Require a second approval.** Payments above a set amount, and all payments to new recipients, should be confirmed by a person at the bank and outside the ERP system.
- **Set limits at the bank.** A daily limit and a list of approved recipients still work when your own server has been taken over.
- **Find out who runs the connection.** Ask your supplier whether another company operates the interface, who can change its code and how changes are recorded.
- **Update the ERP system and close it off.** It should not be reachable from the open internet without a VPN and multi-factor login.
- **Watch the holidays.** The attack came on the night of December 24, when fewer people are at work. Turn on payment alerts and agree who will respond.

If you see a transfer you do not recognise, call the bank first and only then start looking for the cause. The chance of stopping a payment falls quickly.

Sources: [Caixin via Sina](https://3g.sina.com.cn/news/detail/5380483986752176.html), [TechCrunch](https://techcrunch.com/2026/12/27/asia-pacific-ends-2026-on-high-cyber-alert/)
