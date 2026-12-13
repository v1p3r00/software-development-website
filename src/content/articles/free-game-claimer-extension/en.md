---
title: "Free Game Claimer extension grabs free games on Steam, Epic, GOG and more automatically"
description: "A browser extension for Chrome and Firefox checks five stores for giveaways and claims them on a schedule using your existing login session, without asking for passwords."
cover: "/images/library/lib-hw-laptop/cover.webp"
coverAlt: "Backlit laptop keyboard"
coverCredit: "Photo: Gre123gr / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Backlit_Laptop_Keyboard.jpg"
tags: [it-news, gaming, pc-gaming, browser-extensions]
date: 2026-12-13 07:13
image: /articles/free-game-claimer-extension/share.jpg
---

A browser extension called Free Game Claimer can now automatically add free games to your accounts on Steam, the Epic Games Store, GOG, IndieGala and Prime Gaming, Tom's Hardware reported on Saturday, citing VideoCardz. The extension runs in Google Chrome, other Chromium-based browsers and Firefox, and its code is published on GitHub.

The tool is built by a GitHub user going by spin311, who first wrote an automated claim tool for the Epic Games Store and later turned it into a browser extension.

## How it works

The extension does not ask for usernames or passwords. Instead, you sign in to each store yourself in the browser, and the extension reuses that saved login session. As Tom's Hardware puts it, "the app itself doesn't ask for your credentials."

By default it checks for free titles and claims them once a day. The schedule can be changed to run on browser start, every hour, every 6 hours or every 12 hours. According to the project's GitHub page, users can choose which platforms to check and see a count of games claimed so far. The extension uses standard browser APIs for storage, tabs, scripting and alarms.

A "Claim now" button runs the check immediately. Tom's Hardware says this "often works flawlessly", but stores may sometimes present a CAPTCHA that has to be solved by hand.

A separate Free Games tab lists current and upcoming free titles and can be filtered by service, which is useful even for people who prefer to claim games manually.

## Some open questions

Free game giveaways have become a fixture of PC gaming. The Epic Games Store hands out titles weekly, and GOG, Prime Gaming and others run regular promotions. Keeping up across several stores is tedious, which explains the appeal of automation.

There are trade-offs. Games that are added automatically may go unnoticed in a library, which undercuts the promotional purpose stores have in giving them away. Readers in forum discussions also asked about data collection and the risk of account hijacking, and the Tom's Hardware report does not address those concerns. The GitHub page itself lists both MIT and GPL-3.0 licence information, so the exact licence terms are not entirely clear.

The reports include no comment from the stores, and their terms of service on automated claiming were not discussed.

## What it means for you

If you want every free game without checking five storefronts, this is a convenient option, and the session-based approach means you never type a password into the extension. Still, any extension with scripting access to logged-in store pages can act on your accounts, so install it only from the official browser store listing or build it from the GitHub source, review the permissions it requests, and keep two-factor authentication enabled on every store account. If you would rather keep a small, curated library, the Free Games tab with manual claiming may be the better fit.

Source: [Tom's Hardware](https://www.tomshardware.com/video-games/pc-gaming/free-game-claimer-browser-extension-claims-free-games-automatically-on-steam-epic-gog-and-more-runs-in-chrome-and-firefox-without-asking-for-credentials), [GitHub](https://github.com/spin311/epic-free-games-claim)
