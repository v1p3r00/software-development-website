---
title: "Apple starts age checks for new accounts in California on January 1, Alabama is on hold"
description: "From January 1, 2027, a parent must confirm the age of under-18s opening an Apple Account in California. Apple has paused its Alabama rollout."
cover: "/images/library/lib-regulation-court-2/cover.webp"
coverAlt: "Wood-panelled courtroom"
coverCredit: "Photo: Brandonrush / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Boone_County_Courthouse_Courtroom.jpg"
tags: [it-news, apple, regulation]
date: 2026-12-24 07:09
image: /articles/apple-california-age-assurance/share.jpg
---

From January 1, 2027, a parent or guardian will have to confirm the age of anyone under 18 who creates an Apple Account in California. Apple has told developers how the change works, 9to5Mac reported on December 23. A similar rollout in Alabama, planned for the same day, has been put on hold.

## What changes in California

The rule applies to accounts created on or after January 1. For these accounts, app developers automatically receive the user's age category through Apple's Declared Age Range API.

The new behavior requires iOS 27.3, iPadOS 27.3 or macOS 27.3, or a later version.

## Why Alabama is paused

Alabama's law, HB161, also takes effect on January 1. Apple says rulemaking in the state is still pending and may affect what companies have to do to comply. The company has therefore stopped its planned implementation for now.

There is a precedent. A year earlier Apple paused similar changes in Texas after a court ruling, and then rolled them out in June. The Alabama pause may therefore turn out to be temporary, although Apple has not given a new date.

Indonesia and the United Arab Emirates are next on the list. Apple says requirements for both are coming soon, again without dates.

## What developers have to do

Apple's support page on age assurance puts most of the work on developers. The main points are these:

- Where the law requires it, the app has to check the user's age through the Declared Age Range API.
- Apple does not enforce an app's own age restrictions. That remains the developer's job.
- An 18+ rating does not remove the need to use the API where it is required.
- When an app gets a significant update, a child may need a parent's consent before using it. Developers decide what counts as significant under the applicable law.
- If a parent withdraws consent, Apple stops the app from launching.

Apple also advises developers to ask a lawyer about their own obligations. The rules can be tried out in Apple's Sandbox test environment, including age ranges, location-based limits and withdrawn consent.

Outside the regions with such laws, an app sees an age range only if the user has chosen to share it.

## Why it matters for your business

If your app is available only in Europe, this announcement changes nothing for now. If it can be downloaded in the United States, check three things before January 1:

- whether the app is offered in California and has content or features limited by age,
- whether it already uses the Declared Age Range API and handles the case where no age is returned,
- whether it reacts correctly when a parent withdraws consent.

Collect only the age data you need. An age category is still personal information about a child, so your privacy policy should say what you do with it.

Sources: [9to5Mac](https://9to5mac.com/2026/12/23/apple-details-age-assurance-requirements-for-california-alabama-rollout-paused/), [Apple Developer](https://developer.apple.com/support/age-assurance)
