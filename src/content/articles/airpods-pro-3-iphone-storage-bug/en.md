---
title: "AirPods Pro 3 bug can fill iPhone storage with copies of the same 18 MB update"
description: "Users report gigabytes lost in System Data because of a wrong version number on Apple's server. Here is how to check your iPhone and stop it for now."
cover: "/images/library/lib-mobile-smartphones/cover.webp"
coverAlt: "Five smartphones side by side"
coverCredit: "Photo: Kskhh / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:5_different_Smartphones.jpg"
tags: [it-news, gadgets, software]
date: 2026-12-30 07:40
image: /articles/airpods-pro-3-iphone-storage-bug/share.jpg
---

Some iPhones paired with AirPods Pro 3 keep unpacking the same earbud update until it takes up many gigabytes, according to user reports covered by Notebookcheck and 9to5Mac on December 29, 2026. Each copy is about 18 MB. Apple had not announced a fix when the articles appeared.

A developer described the problem on Apple's Developer Forums on December 20. MacRumors was able to reproduce the repeated install attempts on the beta version of iOS 27.4.

## What goes wrong

Your iPhone regularly checks Apple's server to see whether there is new firmware, the built-in software of the earbuds. In the file for the AirPods Pro 3 the version number is written incorrectly. It begins with 91, although it should read 9.1.47, Notebookcheck reports.

The iPhone therefore thinks a newer version exists and unpacks it. The earbuds refuse it, because they already run that same firmware, called 9B47. At the next check everything starts again.

iOS deletes the copies over time. According to the developer, though, the cleanup pauses while the AirPods are connected, so the copies pile up.

## How much space is lost

- The developer saw about 120 to 137 GB of System Data after four weeks. A second iPhone, used with a different pair of AirPods Pro 3, had only about 8 GB.
- In 37 hours the same person counted 468 new copies and 116 deletions, a net gain of about 6.3 GB.
- A Reddit user measured a loss of 3.44 GB in 11 minutes.
- MacRumors saw free space fall by 300 MB after one reconnection.

These are individual reports, and some owners do not see the problem at all. Nobody has published how many people are affected.

## How to check your iPhone

1. Open Settings, then General, then iPhone Storage.
2. Note the size of System Data at the bottom.
3. Connect the AirPods Pro 3 and look again later.

Steady growth points to this bug. A large number alone proves nothing, because logs and temporary files also count as System Data.

## What you can do now

Open the Bluetooth settings, tap the info button next to the AirPods Pro 3 and choose Forget This Device. New copies stop, and the old ones disappear slowly, possibly over several days. This also removes the earbuds from your other Apple devices, and the bug can return after you pair them again.

Switching off Bluetooth also helps, but only while it stays off. The Reddit user reported that System Data fell from 48.6 GB to about 34 GB this way.

Do not erase the phone. The developer did so, and a few hours later there were 42 new copies.

## What it means for you

If you have enough free space, you can simply watch the number and wait. If storage is nearly full, unpair the earbuds for a few days and back up your photos first. The error sits on Apple's server, so the company may be able to correct it without an iOS update, as the Reddit user argues. That is an opinion from outside Apple.

Source: [Notebookcheck](https://www.notebookcheck.net/AirPods-Pro-3-bug-can-fill-iPhone-storage-with-hundreds-of-copies-of-the-same-18-MB-update.1490888.0.html), [9to5Mac](https://9to5mac.com/2026/12/29/airpods-pro-3-storage-bug-iphone/)
