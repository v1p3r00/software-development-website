---
title: "Apple rolls out age verification tools worldwide"
description: "The features help it meet child safety laws on adult apps."
cover: "/images/library/lib-regulation-eu/cover.webp"
coverAlt: "Berlaymont building, seat of the European Commission"
coverCredit: "Photo: Andersen Pecorone / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Berlaymont_building_2015.jpg"
tags: [it-news, apple, regulation]
date: 2026-02-25 01:45
---

Apple has started blocking downloads of adult-rated apps in Australia, Brazil and Singapore for users who have not been confirmed as adults, and is expanding the age tools it offers developers. Apple announced the changes on its developer news site on 24 February 2026, and TechCrunch reported them the same day. The moves respond to a growing number of child safety laws around the world.

## Australia, Brazil and Singapore

"Starting February 24, 2026, Apple will block users in Australia, Brazil, and Singapore from downloading apps rated 18+ unless they have been confirmed to be adults through reasonable methods," Apple wrote. "The App Store will perform this confirmation automatically." Apple added that developers "may have separate obligations to independently confirm that their users are adults" under local law.

In Brazil, developers can also use Apple's Declared Age Range API to learn a user's age category, if the user or a parent or guardian agrees to share it. The API also returns a signal about how the user's age was confirmed. Apps that declare loot boxes in Apple's age rating questionnaire will have their rating on the Brazilian App Store raised to 18+.

## Utah and Louisiana

In two US states, Apple will share the age category of users with new Apple Accounts with apps that request it through the Declared Age Range API. This starts on 6 May 2026 in Utah and on 1 July 2026 in Louisiana. Apple is also expanding related tools, including a Significant Change API in PermissionKit, a new age rating property in StoreKit and App Store Server Notifications.

## What the API does

The Declared Age Range API lets apps get a user's age range without seeing personal details such as a date of birth. The updated version, now in beta, adds three signals: whether age-related legal requirements apply to a user, whether the user must share an age range, and whether a parent or guardian must approve significant app updates for a child. When releasing such an update, Apple said, developers "must follow the Human Interface Guidelines and provide users with a meaningful description of the update."

## Texas on hold

In Texas, Apple made changes in October 2025 but paused some plans in December because the state's app store law is being challenged in court, according to TechCrunch.

## Why it matters

Laws in several countries and US states now require app stores or developers to check users' ages. Apple's approach puts much of that work into the App Store and the operating system, so that apps receive an age category instead of collecting identity documents themselves. Developers in the affected markets still need to check whether local rules require more.
Also reported by: [Apple Developer News](https://developer.apple.com/news?id=f5zj08ey)

Source: [TechCrunch](https://techcrunch.com/2026/02/24/apple-rolls-out-age-verification-tools-worldwide-to-comply-with-growing-web-of-child-safety-laws/), 25 February 2026
