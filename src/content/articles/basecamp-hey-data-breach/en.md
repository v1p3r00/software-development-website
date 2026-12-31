---
title: "Basecamp and HEY maker exposes 76,000 accounts after publishing an internal key"
description: "37signals says the key sat in public code for over a year. Names, emails and billing details were read on December 30, but no passwords or full card numbers."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Set of rake lock picks"
coverCredit: "Photo: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-news, security, data-breach]
date: 2026-12-31 07:46
image: /articles/basecamp-hey-data-breach/share.jpg
---

37signals, the company behind the project tool Basecamp and the email service HEY, disclosed on December 30, 2026 that someone had read the details of about 76,000 customer accounts. The visitor used one of the company's own internal keys, which 37signals had published in public code by mistake. The breach covers Basecamp, HEY, Fizzy and the company's older products.

"This was our fault, and we're really sorry," the company writes in its notice.

## What was read

For every affected account, the exposed data includes the owner's name and email address, the account name, the plan and the date it was opened. For some accounts there is more:

- billing address, renewal date, and the dates and amounts of invoices
- card brand, last four digits and expiration date
- the extra email address that receives invoices, and custom notes on them
- when the account was last used and how much storage it takes up
- a short internal note that the team kept about the account

37signals says passwords, full card numbers and the content customers store in its products were not accessed. The card details that were exposed are not enough to charge a card. The company has found no changes to customer accounts.

## The key was public for over a year

The key had been visible for more than a year. 37signals shut it off on December 30, the day of the access.

Its logs go back only about a month. They show no use by outsiders before December 30, but the company cannot check anything older, so it does not rule out earlier access. That leaves a period of roughly a year without an answer.

The company has since replaced the key and restricted where keys to its billing system can be used. It is also notifying data protection authorities.

## Who will be contacted

37signals is emailing the owners of affected accounts. The subject line is similar to "Your Basecamp account details were exposed." Some former HEY users may never get the message, because the address they had with the service is closed. They can write to privacy@37signals.com and ask what was stored about them.

Customers do not need to change anything in their accounts. The company does warn about fake emails and says it will never ask for a password or a card number by email.

## Why it matters for your business

If your company uses Basecamp or HEY, expect convincing scam messages. Someone who knows your plan, your last invoice amount and the last four digits of your card can write a believable payment request. Tell the person who handles invoices, and open the service by typing its address instead of following a link in an email.

The cause is a mistake any team that writes software can make:

- **Scan your code for keys.** Search public and private repositories, including their history, with a secret scanning tool.
- **Replace a leaked key at once.** Deleting it from the code is too little, because copies may already exist.
- **Limit what each key can do.** A key should reach only the data it needs, and only from known servers.
- **Keep logs longer.** One month of records could not answer the main question here.

Source: [37signals](https://37signals.com/notice/2026-12-30), [9to5Mac](https://9to5mac.com/2026/12/30/basecamp-and-hey-maker-discloses-data-breach-affecting-76000-accounts/)
