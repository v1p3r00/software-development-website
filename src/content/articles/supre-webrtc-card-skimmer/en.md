---
title: "Card skimmer sat on Supré's online checkout for six weeks, over 32,000 customers may be affected"
description: "The Australian fashion retailer says the code is gone. It came in through a third-party tool and copied card data from November 10 to December 24."
cover: "/images/library/lib-security-cctv/cover.webp"
coverAlt: "Surveillance camera on a pole"
coverCredit: "Photo: Holzklöppel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Surveillance_camera_in_K%C3%B6nigsdorf.jpg"
tags: [it-news, security, ecommerce, card-skimming]
date: 2026-12-27 07:22
image: /articles/supre-webrtc-card-skimmer/share.jpg
---

More than 32,000 customers of the Australian fashion retailer Supré may have had their card details stolen on the company's own checkout page. The malicious code was active from November 10 to December 24, 2026, The Hacker News reports, citing ABC News. A company spokesperson said it has since been removed.

The number describes customers who may be affected. It is not a count of confirmed thefts.

## What shoppers saw

According to a report by SSBCrack News, the code covered the real card fields with fake ones. A customer typed in the card data, the fake window closed, and then the genuine payment form appeared. The only visible sign may have been that the shop asked for the details twice.

The attackers could collect:

- card numbers, expiry dates and security codes
- names, email addresses and phone numbers
- postal addresses

The same report says there is no indication that customers who paid with Apple Pay, Google Pay or PayPal were affected by this method.

## The way in was an outside tool

Supré's site was not breached directly, according to SSBCrack News. The code arrived through SkyGlue, a website-monitoring tool from another company that ran on the shop's pages. Supré has turned the tool off and says internal and independent specialists have checked that the site is secure.

Security firm Sansec and the researchers at Ohey link the attack to a group tracked as KghRtc or QuickFetch. Sansec says dozens of retailers worldwide have been hit in a similar way since October. The Hacker News lists the usual entry points as public code delivery networks, accessibility widgets, advertising and analytics scripts, and rogue Google Tag Manager containers.

## Why it was hard to spot

The group moves stolen data over WebRTC, the browser technology that video calls use. Researcher Matt Kirkland says the group "hijacks the browser's video-call channel so stolen cards never appear in ordinary web logs."

Tools that watch only normal web requests can therefore miss it. Researcher Scott Helme and Sansec documented the Supré case on December 23, a day before the code was gone.

## Another Australian case

Electrolux has disabled online payments on its Australian websites after a different skimmer, called RTCGnaw, was found there. Helme says that code was present for about four months and was on all five affected sites by September 8. The sites include the Electrolux, Westinghouse and AEG shops.

## What it means for you

If you paid by card on Supré's website between November 10 and December 24, check your statement and ask your bank about a replacement card. The security code was among the stolen data, so waiting for the first strange payment is a poor plan. Expect phishing messages too, because contact details were taken as well.

When you shop online, a digital wallet such as Apple Pay or Google Pay keeps you from typing the card number into the page. Stop if a shop asks for the same card data twice.

If you run a web shop, list every outside script that loads on the checkout page and remove those that payment does not need. Ask your developer whether your monitoring covers WebRTC connections, not only ordinary requests.

Sources: [The Hacker News](https://thehackernews.com/2026/12/webrtc-skimmer-may-have-stolen-32000.html), [SSBCrack News](https://news.ssbcrack.com/hackers-stole-credit-card-details-from-supre-shoppers-for-six-weeks-through-fake-checkout-attack/)
