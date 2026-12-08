---
title: "Firefox for Android adds Play Integrity checks, hitting custom ROMs"
description: "Mozilla uses the token to rate-limit server-side AI features."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, open-source, mobile]
date: 2026-06-10 00:15
---

Mozilla has added support for Google's Play Integrity API to Firefox for Android, a change that could limit some features for people using custom ROMs or rooted phones. OMG! Ubuntu reported on 9 June 2026 that the check is used to control access to Firefox's server-side AI tools, such as Smart Window.

## What changed

According to a resolved Mozilla bug report, a new library called `lib-integrity-googleplay` has been added to the Firefox for Android codebase. The library asks Google for a Play Integrity token, which Firefox then sends to Mozilla's MLPA (Machine Learning Proxy) server.

The token works as a gate for the AI features that run on servers. OMG! Ubuntu describes the purpose as rate-limiting, "ensuring only unmodified, Play-installed copies of Firefox on Google-certified devices use Mozilla's" computing infrastructure. Google's own documentation says developers can use the API "to check that user actions and requests are coming from your unmodified app binary."

Smart Window itself is built on third-party AI models. Requests go through a Mozilla server that forwards them, so each request costs Mozilla money, which explains the interest in blocking abuse.

## Who is affected

The change does not stop Firefox from being installed or used on uncertified or rooted devices. OMG! Ubuntu stresses that it "does **not** mean Firefox can no longer be installed or run" on them. But users on such devices "might" be unable to use all of the AI features.

Play Integrity is known for blocking users of custom ROMs from banking apps. Projects such as GrapheneOS and LineageOS, which are based on Android's open-source code and ship without Google Play services, have raised concerns about the change.

## Criticism

The move has "raised eyebrows" in the free and open-source community, according to OMG! Ubuntu. Many people use Firefox on Android precisely because it is an open, privacy-focused alternative to Chrome, and tying features to Google's certification sits uneasily with that image. The change also comes after a year in which Mozilla's new leadership announced a project-wide shift toward AI and added more sponsored content and commercial integrations to the browser.

Other device attestation APIs exist, but OMG! Ubuntu notes they are just as restrictive. In a separate bug report, Mozilla had said it was open to exploring alternatives.

The original change is documented in [Mozilla's bug tracker](https://bugzilla.mozilla.org/show_bug.cgi?id=2015109).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/mozilla-firefox-android-google-play-integrity), 9 June 2026
