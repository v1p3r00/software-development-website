---
title: "Five fake Meta Muse apps on Apple's App Store hijacked Facebook accounts despite 2FA"
description: "A researcher found five iOS apps posing as Meta's Muse AI agent that captured Facebook sessions after passing App Review. All have been removed."
cover: "/images/library/lib-mobile-smartphones/cover.webp"
coverAlt: "Five smartphones side by side"
coverCredit: "Photo: Kskhh / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:5_different_Smartphones.jpg"
tags: [it-news, security, meta]
date: 2026-12-20 07:39
image: /articles/fake-meta-muse-apps-app-store/share.jpg
---

Five iPhone apps that impersonated Meta's Muse AI agent passed Apple's App Store review and were then used to take over Facebook accounts, even when two-factor authentication (2FA) was turned on. The apps were documented by security researcher Hussein Saleh in a report published on December 17, and The Hacker News reported on the findings on December 19. All five apps had been removed from the App Store at the time of the report.

## The apps

According to Saleh's research, the five apps and their bundle IDs were:

- Muse Agent - Advertisers (com.elinorfairmont.museagentchatads)
- Agen AI - Profit Tracker (com.dragon.agenprofit)
- Business Manager Pilot AI (com.businesspopup.pilot)
- Muse: AI Agent - AI Assistant (com.muse.companion)
- Muse Ai Prompt Helper: Agent (com.nine.mice.assistant)

All five run from the same backend. Saleh says a paid search result for terms such as "Muse," "Facebook" or "ads manager" could be one of these apps, carrying Meta's Muse logo while being published by someone other than Meta.

## How the attack works

During review, each app looked like a harmless AI tool. After approval, a remote server switched the app to a Meta login screen. This let the operators change the app's behavior in real time without going through App Store review again. The app pulled a Facebook login kit from an external server and opened the real Facebook sign-in page inside an in-app browser window.

When the victim signed in, the session was captured and sent to the operator's server. The attacker then held a live session without needing the victim's password or a new 2FA challenge. "Two-factor does not stop this, because it is spent before the session is taken," Saleh writes. From a hijacked account, attackers could reach Facebook Pages, ad accounts and budgets, and linked Instagram and WhatsApp accounts through Accounts Center.

Saleh says the activity appears to rely on an industrial phishing service. Operators register, add an app by its bundle ID, upload a hosted screen and switch it on from a central dashboard. The admin interface is in Vietnamese and the apps carry Vietnamese seller names, which suggests the operation may be linked to Vietnam. This has not been confirmed.

## Second wave in a month

The case closely follows an earlier campaign found by the same researcher. In a report on December 1, Saleh described 19 apps impersonating Meta's Ads Manager that were on the App Store between November 18 and November 30, according to 9to5Mac. Two of them were promoted as paid ads above Meta's official apps in search results. Those apps also loaded Facebook's real login page in an in-app browser to capture authentication cookies even with 2FA enabled. Apple removed all 19 apps on December 2, one day after the report.

9to5Mac also notes that Apple updated its App Review Guidelines in October 2026 to target so-called bait-and-switch apps, and that Apple's Product Security team had closed an earlier report from Saleh in August 2025, saying malicious apps were outside its scope. The Hacker News article includes no statement from Apple or Meta about the Muse apps.

## What users should do

Anyone who installed one of the listed apps should uninstall it immediately, sign out of all other sessions from a trusted device and change the account password. Saleh notes that a password change alone may not be enough, which is why ending active sessions matters.

## Why it matters for your business

The main targets here are business accounts: Facebook Pages, ad accounts with budgets and linked Instagram and WhatsApp profiles. A hijacked marketing account can burn ad spend, publish scams under a brand's name or lock a company out of its own customer channels. The attack also shows that 2FA does not protect against session theft once a user signs in through a malicious app.

Companies should tell staff who manage social media and ads to use only Meta's official apps or the web interface, and to check the publisher name before installing anything. Regularly reviewing active sessions and admin roles in Meta Business settings, and limiting who has full control of ad accounts, reduces the damage if one login is compromised.

Source: [The Hacker News](https://thehackernews.com/2026/12/five-fake-meta-muse-apps-on-apples-app.html), [9to5Mac](https://9to5mac.com/2026/12/02/apple-pulls-19-fake-meta-ads-manager-apps-from-the-app-store-following-security-investigation/)
