---
title: "Android 18 beta adds separate NFC permissions against payment fraud"
description: "Apps that read cards and services that emulate them need different permissions. A Rust PNG codec joins the graphics stack."
cover: "/images/library/lib-security-cctv/cover.webp"
coverAlt: "Surveillance camera on a pole"
coverCredit: "Photo: Holzklöppel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Surveillance_camera_in_K%C3%B6nigsdorf.jpg"
tags: [it-news, security, mobile]
date: 2026-12-05 22:15
---

Google has released the first beta of Android 18, and one of its main security changes targets contactless payment fraud. Apps that read payment cards over NFC and services that emulate cards now need separate permissions. Help Net Security's Anamarija Pogorelec reported on the release on 7 December 2026.

## Splitting NFC permissions

Until now, the same NFC access covered both reading a card and pretending to be one. Google says separating the two targets relay phishing. In such attacks, a victim is tricked into holding a card to their phone, and the card data is relayed live to a criminal's device at a payment terminal or an NFC-enabled ATM, leading to fraudulent transactions. With separate permissions, an app that only needs to read a card can no longer act as a card, and the reverse.

## A Rust PNG decoder

Beta 1 also brings a PNG codec written in Rust to Android's graphics stack. Matthew McCullough, vice president of product management for Android developer, said it is meant to "harden apps against memory-corruption vulnerabilities when rendering untrusted image data." Image decoders are a common target because they process files from outside sources.

## More privacy changes

The release tightens several other areas. The Photo Picker's location toggle now also covers another way apps request photos, so users can decide whether to share location data. Apps that target Android 18 must explicitly grant file access in some sharing and camera flows. In WebView, access to Android content URIs is off by default, which stops malicious web pages from using the host app's rights to read data. Built-in intelligence services run in a stricter sandbox and have limits on hiding the microphone and camera indicators.

## For developers

Other changes include soft memory limits for background services, time-based garbage collection by default, on-device conversion of HEIF photos to JPEG in the Photo Picker, and an on-device web app installer that lets browsers install supported web apps. Desktop windows keep their positions when a display rotates.

The beta runs on eligible Pixel phones and in the Android Emulator. Google plans updates about every two weeks and targets platform stability for February 2027. Details are in Google's [developer blog post](https://developer.android.com/blog/posts/the-first-beta-of-android-18).

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/12/07/google-android-18-beta-1-released/), 7 December 2026
