---
title: "Game store itch.io says a hacker stole a 2015 copy of its database, 43,000 old passwords disabled"
description: "The attacker broke into an older server on December 15. Anyone who had an itch.io account in April 2015 should change passwords reused on other sites."
cover: "/images/library/lib-gaming-controller/cover.webp"
coverAlt: "Black wireless game controller"
coverCredit: "Photo: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Xbox-360-Controller-Black.jpg"
tags: [it-news, gaming, security, data-breach]
date: 2026-12-22 07:09
image: /articles/itch-io-security-incident/share.jpg
---

The independent game store itch.io has disclosed that an attacker broke into one of its older servers on December 15 and stole a copy of its database from April 2015. The notice, dated December 19 and signed by CEO Leaf Corcoran, was covered by GamingOnLinux on December 21. The attacker also took a 2013 test copy of the website's source code.

## Who is affected

The incident concerns people who had an itch.io account in April 2015, and people whose email address was used for a purchase before then. The notice says the stolen copy contains no activity from after April 2015.

The database includes usernames, email addresses and password hashes. The passwords were protected with bcrypt, but with a weaker setting than is recommended today. Depending on how someone used the site, the copy may also hold their purchase history, IP address, name, address and part of a card number. Full card numbers and security codes were not stored.

Game developers who sold on the site have more at stake. The copy contains sales and payout records, PayPal email addresses, and for a limited group the bank's name and the last four digits of the account. It also contains API keys and external keys, such as Steam keys.

## What the attacker did with it

Some of the old keys still worked. According to the notice, the attacker used them to read profiles, game lists and earnings for a limited number of accounts. Old email verification links opened 10 accounts, for less than 25 minutes. The logs show that only basic pages were loaded and nothing was changed.

The attacker also claimed 575 old purchases for newly created accounts and so gained access to some external game keys. itch.io has reversed these claims. Old access tokens were used to read some customer and seller records at the payment processor, without full card numbers. The processor is still confirming which records were read.

## How itch.io responded

The store cancelled every API key, login link and access token found in the copy. It disabled old passwords on about 43,000 accounts and logged those users out, so they need to set a new password by email. It also replaced all download links and keys issued before April 2015, removed the stolen external keys from the site and began telling developers to cancel them.

## What it means for you

If you had an itch.io account on or before April 14, 2015, and used the same password anywhere else, the store's advice is clear: "please change it on those sites immediately." A password manager makes it easier to have a different one for each site.

Turn on two-factor authentication on itch.io, and be careful with emails that mention your account or an old purchase, because the stolen data could make a fake message look real. If you sold games there before 2015, check which Steam or other keys you uploaded at the time and cancel the unused ones. Questions can be sent to the address in the store's notice with the subject "2026 Security Incident."

Source: [GamingOnLinux](https://www.gamingonlinux.com/2026/12/game-store-itch-io-revealed-a-security-incident/)
