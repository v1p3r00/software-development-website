---
title: "Browser-in-the-Browser phishing is on the rise"
description: "Attackers fake a login pop-up inside a real page."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-news, security, phishing]
date: 2026-01-13 14:45
---

Phishing attacks that use the "browser-in-the-browser" (BitB) technique are becoming more common, Help Net Security reported on 13 January 2026, drawing on research from Trellix, Push Security and Silent Push. Attackers are using it to steal logins for Facebook, Microsoft and Steam accounts, among others.

## How the trick works

A BitB attack draws a fake login pop-up inside a real web page using HTML, CSS and JavaScript. To the victim it looks like a normal browser window, complete with a convincing address bar that shows the real service's login URL, even when the phishing page sits on a domain that has nothing to do with that service. Whatever the victim types goes to the attackers.

Victims are often sent first to a fake CAPTCHA page, which helps the attack slip past automated scanners. The phishing pages themselves are often hosted on legitimate cloud storage services.

## Current campaigns

Trellix described a Facebook campaign that uses fake "Account Suspension", "Action Required" and "Unauthorized Login" alerts and fake legal notices. Push Security documented a Microsoft-themed page that asks users to sign in to view a document. Silent Push saw Steam-themed pages that lure gamers with free in-game items advertised in YouTube videos.

## Phishing kits add the feature

The technique is getting easier to use because phishing kits now offer it. The Sneaky2FA kit has added BitB functionality, and the operators of Raccoon0365 announced a "BITB mini-panel" as part of a service revamp. Silent Push researchers wrote: "There is evidence that Sneaky2FA's shift to BiTB might not be an isolated change."

## How to spot it

- If a login pop-up does not trigger your password manager, be suspicious.
- Try to drag the pop-up outside the browser window or minimise it. A fake window drawn inside the page cannot leave it.
- Turn on two-factor authentication wherever possible.

Phishing-resistant sign-in methods such as passkeys and WebAuthn undermine BitB attacks, because they are tied to the real website's domain, although Help Net Security noted they are not a complete solution.

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/01/13/browser-in-the-browser-bitb-phishing/), 13 January 2026
