---
title: "Android 18 Beta 1 adds permission gates against NFC relay fraud and a Rust PNG decoder"
description: "Google's first Android 18 beta puts payment NFC access behind new permissions, swaps libpng for Rust in Skia and tightens WebView defaults for apps."
cover: "/images/library/lib-mobile-android/cover.webp"
coverAlt: "Three Android smartphones"
coverCredit: "Photo: Samsung Galaxy Note 10 & Google / Wikimedia Commons, CC BY 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Android_phones.jpg"
tags: [it-news, android, security]
date: 2026-12-10 07:34
---

Google has released the first beta of Android 18, and several of its changes target security problems that have hurt Android users in recent years. The update, published on 4 December 2026 by Matthew McCullough, vice president of product management for Android Developer, adds new controls against NFC relay attacks on contactless payments, replaces the C++ libpng library with a Rust implementation in the Skia graphics engine, and changes a WebView default that could expose app data.

"Today we're releasing the first Beta of Android 18, continuing our work to build a platform that prioritizes privacy, security, and refined performance," McCullough wrote on the Android Developers blog. Beta 1 is API level 38 and is available to eligible Pixel phones through the Android Beta program, or through emulator images in Android Studio.

## Locking down payment NFC

NFC relay fraud has become a common way to steal from contactless cards. Malicious apps on a victim's phone capture live card data and pass it in real time to criminals, who replay it at a payment terminal or an NFC-enabled ATM. The Hacker News noted that families of Android malware such as WindRelay rely on this technique.

Android 18 introduces what Google calls "granular permission gating for financial Application Identifiers (AIDs)." Access to payment-related NFC functions moves behind two new normal-level permissions:

- `android.permission.NFC_PAYMENT_AID_CE` for Host Card Emulation services, which let a phone act as a payment card.
- `android.permission.NFC_PAYMENT_AID_READER` for reader-mode apps that talk to external payment cards.

A new method, `NfcAdapter.getAidsForPaymentPermission()`, lets apps ask which protected payment AID prefixes the platform enforces. The aim is to make it harder for an app without a legitimate payment role to quietly read or emulate cards.

## Rust replaces libpng in Skia

Image parsing is a classic source of memory-corruption bugs, because apps often display pictures from untrusted sources. In Android 18, Skia, the 2D graphics library behind much of Android's rendering, uses a Rust PNG implementation instead of libpng for decoding and encoding PNG files and PNG images embedded in ICO files.

Google describes the change as a drop-in replacement with pixel and feature parity, including NinePatch assets, gainmaps and HDR metadata. According to McCullough, it is meant to help "harden apps against memory-corruption vulnerabilities when rendering untrusted image data."

## WebView and other changes

For apps that target Android 18, the default value of `WebSettings.getAllowContentAccess()` changes from true to false. "When allowContentAccess is disabled, WebView blocks all attempts to access content:// URIs," Google says. That covers `loadUrl()`, iframes, images, `fetch()` and other web APIs, and stops malicious web content from using an app's own privileges to reach its local data. Apps targeting API 38 will also face restrictions on implicit URI grants, although Beta 1 does not enforce them yet.

The beta also brings per-process soft memory limits for background services, time-based garbage collection turned on by default in the ART runtime, an inline camera tile in the Photo Picker and desktop windowing refinements.

Google plans biweekly beta updates and is targeting Platform Stability, when APIs and app-facing behaviour are final, in February 2027. The final release will follow "several months" later, according to the blog post.

## Why it matters for your business

Banks, payment providers and fintech app makers should test their NFC flows against Beta 1 now. If an app uses Host Card Emulation or reads payment cards, it will need to declare the new permissions, and leaving them out is likely to break payment features once the app targets the new API level.

Developers with apps that use WebView to show local files should check whether they rely on content URI access and set it explicitly if they need it. For everyone else, the Rust PNG decoder is a protection that arrives without any code changes. Companies that manage Android fleets can expect the payment protections to reduce one route of card fraud once Android 18 reaches devices, though older phones that never receive the update will remain exposed.

Source: [Android Developers Blog](https://developer.android.com/about/versions/18/blog-beta1), [The Hacker News](https://thehackernews.com/2026/12/google-releases-android-18-beta-1-with.html)
