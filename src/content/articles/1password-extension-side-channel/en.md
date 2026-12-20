---
title: "1Password browser extension leaked names, emails and card digits to websites through autofill menu height"
description: "A Terra researcher showed that any page could infer vault data while 1Password was unlocked. Card and name leaks are fixed, emails still leak by default."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-news, security, password-managers]
date: 2026-12-20 07:48
image: /articles/1password-extension-side-channel/share.jpg
---

A web page visited while a 1Password vault is unlocked could work out the user's name, email addresses and the first and last four digits of saved payment cards, according to research published on December 17, 2026 by Oren Yomtov of offensive security company Terra. The issue affects the 1Password browser extension for Chromium-based browsers in its default configuration. Two updates released in December closed the card and name leaks, but email addresses can still be inferred unless users change a setting.

## How the attack works

1Password shows its autofill suggestions in a menu that sits inside a closed shadow DOM, so a web page cannot read its contents directly. What a page can do is measure the menu's height. As the extension filters its suggestions based on what is typed into a field, the menu shrinks, grows or disappears.

A malicious page can exploit this by typing guesses into its own form field and watching the result. If the menu disappears, the guess matches nothing in the vault and the page drops it. If the menu stays, the page adds another character and keeps going. Terra says each attempt takes one rendering frame. To keep the victim from noticing, the page hides both its own field and the 1Password menu using DOM-based extension clickjacking, a technique Marek Tóth presented at DEF CON 33 in 2025.

On the researchers' own vault, the page recovered the card digits for three cards in about 15 seconds and a full email address in under 30 seconds. Terra has published a demo page, called 1Leak, which runs locally in the browser so users can test their own unlocked vault.

## Disclosure and fixes

Yomtov reported the problem to 1Password through HackerOne in October 2026, against extension version 8.12.41.1 on default settings. According to Terra's timeline:

- On December 1, version 8.12.48.25 fixed the card leak by matching card suggestions on the item title instead of the card number.
- On December 8, 1Password said it would remove first and last name matching from Identity suggestions and add a setting for email and username matching.
- On December 15, version 8.12.50.20 shipped both changes. Names no longer leak.

Email addresses still leak on default settings, because the dynamic filtering remains and email and username suggestions are switched on by default. Terra quotes 1Password as saying it has "decided to retain field matching and accept the residual exposure for those fields."

The researchers also point to a line in 1Password's own advisory, which says "no webpage can directly access your information without interaction with the browser extension's autofill element." Terra says its page read the data without any interaction from the user.

## Mixed results in independent testing

BleepingComputer tried the demo in Chrome and Edge with the 1Password extension and a vault holding up to 10 logins, with all suggestion options enabled. In its test the demo leaked no data, and the reason is unclear. During the run the demo reported that 1Password had stopped responding, followed by a 25-second pause. It logged 26 recovery attempts on Edge and 12 on Chrome. BleepingComputer asked 1Password for comment but had not received a reply at publication.

The research arrives shortly after 1Password published its root cause analysis of a separate November breach, which the company traced to a fake job interview. The two issues are not related.

## Why it matters for your business

Browser extensions for password managers sit on every page an employee opens, so small information leaks there can be useful to phishing operators. An email address and the last digits of a company card are exactly the details that make a targeted message look credible. IT teams that manage 1Password should make sure the extension is at version 8.12.50.20 or later, and consider turning off "Show emails and usernames in autofill suggestions" under Settings, Autofill & save, Suggestions, which Yomtov recommends. Locking the vault when it is not in use also shortens the window in which a page can probe it.

Source: [BleepingComputer](https://www.bleepingcomputer.com/news/security/side-channel-attack-could-leak-1password-vault-data-to-any-site/), [Terra](https://www.terra.security/blog/1leak-1password-autofill-leak)
