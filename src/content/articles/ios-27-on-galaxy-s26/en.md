---
title: "iOS 27 runs on a Samsung Galaxy S26 through the iDroid app, without an emulator or root access"
description: "The open-source iDroid project starts Apple's iOS 27 as an app on Android phones. The Camera app works, while iCloud and the App Store do not."
cover: "/images/library/lib-mobile-smartphones-2/cover.webp"
coverAlt: "Smartphones running different operating systems"
coverCredit: "Photo: Carlos Varela / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Various_smartphones_-_Android,_Blackberry,_Windows_Phone,_and_iOS.jpg"
tags: [it-news, reverse-engineering, apple, android]
date: 2026-12-23 07:37
image: /articles/ios-27-on-galaxy-s26/share.jpg
---

Apple's iOS 27 can run on a Samsung Galaxy S26 as if it were an ordinary Android app. Filipe Esposito of Macworld tried the open-source project iDroid on the phone, and 9to5Mac reported on the result on December 22. The system starts without an emulator, a custom ROM or root access, but several Apple services do not work.

## How iDroid works

The project's documentation says iDroid runs an unmodified copy of iOS directly on the phone's arm64 processor. iPhones and Android phones both use this processor architecture, so the instructions do not have to be emulated.

What is missing on an Android phone is Apple's XNU kernel, the core of the operating system. iDroid replaces it. "There is no CPU emulation and no hypervisor: a small program, `ikernel`, stands in for Apple's XNU kernel," the documentation says. The program catches the requests that iOS makes to its kernel and answers them. On supported graphics chips, commands for Apple's Metal graphics interface are translated to Vulkan, which Android uses.

Esposito describes the app as using AI to translate iOS code. The project's documentation does not mention AI, so the exact role it plays is unclear.

## What works and what does not

On the Galaxy S26, iOS identifies the device as an iPhone 14. According to Esposito most things work, including switching between the phone's cameras in Apple's own Camera app. Closing iDroid returns the user to Android.

The main limits are:

- iCloud does not work
- the App Store does not work, even with an Apple account
- there is no lock screen
- App Store downloads are encrypted and cannot run, only unencrypted app files can be installed

The developers call the project a "work in progress" and warn: "Expect rough edges and missing features."

## What a phone needs

iDroid requires an arm64 Android phone with at least 6 GB of memory, and 8 GB is recommended. It also needs 50 GB of free storage. For usable graphics the phone must have Android 11 or later and a supported graphics chip. Without one, the processor draws the picture, which is slow.

The first start takes a few minutes. After that, iOS reaches the Home Screen in under a minute, according to the documentation. The published version uses the iOS 27.2.1 firmware for the iPhone 14.

## The legal side

The repository says it contains no Apple firmware and no Apple code. The app downloads the firmware from Apple's servers during setup. The documentation adds that Apple's license governs the use of that firmware and that users are responsible for complying with it. iDroid is not affiliated with Apple or Google. The 9to5Mac report does not include a reaction from Apple.

## What it means for you

For now iDroid is a technical experiment for curious users. It does not replace an iPhone, because iCloud and the App Store are missing. If you want to try it, use a spare phone and do not put important data on it. Get the app only from the project's own GitHub page, since popular projects like this often attract fake copies.

App developers should also keep testing on real iPhones. A replacement kernel and translated graphics can behave differently from Apple's hardware.

Sources: [9to5Mac](https://9to5mac.com/2026/12/22/ios-27-running-on-a-samsung-galaxy-s26-without-an-emulator/), [iDroid documentation on GitHub](https://raw.githubusercontent.com/tiann/iDroid/main/README.md)
