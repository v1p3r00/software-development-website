---
title: "Card skimmers found on more than 300 payment pages, from parking fines to property taxes"
description: "Guardio Labs links payment pages in eight countries to one operation called PartyLine. Attackers mostly tamper with scripts and forms shared by many sites."
cover: "/images/library/lib-payment-terminal/cover.webp"
coverAlt: "Card payment terminal with a PIN pad"
coverCredit: "Photo: Santeri Viinamäki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:IZettle_PIN_payment_terminal.jpg"
tags: [it-news, security, ecommerce]
date: 2026-12-25 07:37
image: /articles/partyline-card-skimmers-300-pages/share.jpg
---

More than 300 payment pages in eight countries have been fitted with code that steals bank card details, according to research by Guardio Labs published by The Hacker News on 24 December 2026. The operation, which Guardio calls PartyLine, reached portals for parking fines, utility bills, county property taxes, social security and prison phone credit, as well as ticket sellers and a platform behind more than 220 furniture stores.

## One supplier, many victims

The attackers often do not need to break into each site. They change a file or form that many sites load from the same provider.

- **Payway.** In the first wave, documented in November, they altered a checkout form hosted by this payment processor. About 80 US newspaper sites were exposed, including the Boston Herald, Denver Post and New York Daily News. The malicious line was removed on 19 November.
- **RenCommerce.** Code was added to a jQuery file served to the platform's furniture stores. It takes card data when a shopper hovers over the "Place order" button, even without a click.
- **ArrowPOS.** A shared script of this restaurant ordering system carried a skimmer to about 290 ordering pages.
- **UserWay.** Code was appended to the company's widely used accessibility widget.

The ArrowPOS case shows how persistent the attackers are. According to the security firm Reflectiz, the file was infected on 7 December, replaced with a clean copy on 11 December and infected again on 16 December. It was still compromised on 20 December. Reflectiz has not established whether card data was actually stolen there.

## How the skimmer stays hidden

The loader waits until a card field appears on the page. In most versions it then opens a WebRTC data channel to the attackers' server on UDP port 40000 and receives the skimmer through it. Tools that watch ordinary web requests can miss this traffic.

"The server checks the page, the IP address and the browser before it sends anything," said Yuval Barkan, vice president of research and innovation at Guardio. One captured version, about 2.7 KB in size, collects the card number, expiry date and CVV, plus name, email, phone and address when asked to.

Guardio counted more than 1.69 million loader requests between 10 November and 18 December. That is the number of times the code was requested, and it does not equal the number of stolen cards.

## Overlap with earlier findings

The findings overlap with work by Reflectiz, Report URI, Source Defense, Jscrambler and Sansec. Last week we wrote about [skimmers posing as Vue, jQuery and Bootstrap](/articles/jsdelivr-webrtc-card-skimmers/) on jsDelivr and the CDN of the retailer Lowe's. Sansec tracks the actor as QuickFetch and says it has been active since at least June.

## Why it matters for your business

If you take card payments online, a supplier's script on the checkout page is part of your own risk. The researchers' advice for operators includes these steps:

- List every script that loads on payment pages and remove those you do not need there.
- Pin library versions, verify them and check hosted copies for changes.
- Watch checkout pages for WebRTC connections and avoid broad permissions in the Content Security Policy.
- Test the cart and checkout pages too. Reflectiz notes that scanners which load only the home page never see this code.

If you ordered from a restaurant page running on ArrowPOS since 7 December, check your card statement and report unknown charges to your bank.

Sources: [The Hacker News](https://thehackernews.com/2026/12/hackers-plant-card-skimming-loaders-on.html), [Hackread](https://hackread.com/reflectiz-finds-payment-card-skimmer-hidden-in-arrowpos-code-exposing-290-restaurant-ordering-pages/)
