---
title: "Italian spyware sat in Apple's App Store for six months"
description: "404 Media reports that surveillance company UltraMob had spyware in the store for half a year."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Close-up of an electronic circuit board"
coverCredit: "Photo: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-news, security, mobile]
date: 2026-12-01 20:45
---

A spyware app made by an Italian surveillance company sat in Apple's App Store for about six months before Apple removed it. Researchers at the Italian digital rights group Osservatorio Nessuno named the spyware UltraMob and traced it to Robco, a company that sells surveillance tools to government clients. Lorenzo Franceschi-Bicchierai reported the findings for 404 Media, and 9to5Mac followed up on 30 November 2026.

## How it was disguised

The app was called MySupport, and its listed developer was Mkv. It advertised diagnostic tools for call quality, mobile coverage and connection speed, plus a feature to remove duplicate contacts and photos. Each of these features served as a pretext to ask for permissions, including access to the microphone.

The surveillance functions were hidden behind what looked like an upgrade. Redeeming a code, presented as unlocking a "Pro" version, switched them on. The researchers also linked Robco to two other Italian companies, Makrovision and Mkv.

## What it could do

Once activated, UltraMob could record ambient sound, read contacts, track location continuously, copy photos and videos, and receive push notifications that could switch the spyware off again. According to the researchers, the app was designed to "reset the spyware to disarm it and stop its capabilities."

The latest iOS version could also reach WhatsApp messages, media and group memberships through an exploit for a vulnerability that Apple patched in August. According to 404 Media, "The exploit only worked on iPhones running out-of-date iOS 26.0 to 26.6.1 and iOS 27.0 beta 4." An Android version, spread through phishing sites rather than Google Play, was more powerful and could record calls and block its own removal.

## Scale and Apple's response

Sensor Tower estimates fewer than 5,000 downloads on iOS. The researchers could not identify any victims. Apple told 404 Media that it removed the app after finding hidden code that collected user data without disclosure, and said it rejected more than 22,000 app submissions with hidden features in 2025.

## Why it matters

Apple presents App Store review as a main reason the iPhone is safer than other platforms. This case shows that an app built to hide its real purpose can pass review and stay available for months. Government spyware that once relied on expensive zero-click exploits can also reach targets through ordinary-looking apps, especially when the target is persuaded to install one and enter a code.

Keeping iOS updated would have blocked the WhatsApp exploit. Users should also be wary of support or diagnostics apps that someone else asks them to install.

Also reported by [404 Media](https://www.404media.co/government-malware-was-just-sitting-on-the-apple-app-store-for-months/).

Source: [404 Media](https://www.404media.co/who-asked-for-this/), 1 December 2026
