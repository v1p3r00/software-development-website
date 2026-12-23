---
title: "Researcher shows zero-click attack on Google Messages that starts with an RCS attachment"
description: "The chain could run code inside the app on a Pixel 9 Pro XL without a tap. Google has closed the entry point through a Play Store app update."
cover: "/images/library/lib-mobile-android/cover.webp"
coverAlt: "Three Android smartphones"
coverCredit: "Photo: Samsung Galaxy Note 10 & Google / Wikimedia Commons, CC BY 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Android_phones.jpg"
tags: [it-news, security, android]
date: 2026-12-23 07:39
image: /articles/google-messages-rcs-zero-click/share.jpg
---

Security researcher Gabriele Digregorio has published an attack chain that could run code inside Google Messages on an Android phone without the owner tapping anything. It begins with an attachment sent over RCS, the messaging standard that is replacing SMS. The Hacker News covered the research on December 21. Google has already closed the entry point in newer versions of the app.

This is a demonstration by a researcher. The report mentions no attacks on real users.

## How the attack worked

Google Messages downloads incoming RCS attachments in the background by default. The app used the file name chosen by the sender without removing path characters. A name that began with "../" could therefore place a file outside the attachment folder, among the app's own internal files.

The rest of the chain had several steps:

- The attacker planted forged settings files for the app's spam detection component.
- The app loaded them the next time it restarted.
- An ordinary text from a number that was not in the contacts started the spam check, which ran the planted code.
- A memory bug then allowed a program supplied by the attacker to run.

The planted files survived app crashes. They worked as a back door until the owner cleared the app's data.

## The limits

The researcher built and tested the chain on a Pixel 9 Pro XL. It did not succeed every time, because the memory step depended on conditions on the phone and on the exact version of the app. After a failed attempt, the attacker could try again by sending another message.

The attacker also needed a working RCS account and had to send the file directly through the RCS service, because the app's own send function cleans up file names. The code ran within the Google Messages process, which is where a user's conversations are handled.

## What Google fixed

Digregorio reported the problem on September 2. Google accepted it on September 23 and awarded a "$5,000.00 novelty bonus" on November 19 through its mobile bug bounty program.

According to the researcher's analysis of 47 public versions of the app, the file name fix reached everyone in build 328483063. Build 329290063 also blocks two component formats that the attack abused. The analysis was made with the help of an AI model and is described as a best-effort reconstruction.

Some weaknesses remain. The researcher says a second path problem and the memory bug are still in current versions. The attack could reach them only through the entry point that is now closed.

## No CVE number so far

No CVE identifiers have been assigned. The researcher asked Google about them and got no reply. This matters for companies whose security tools look for known CVE numbers, because such tools may not flag an old version of the app.

## What it means for you

The fix comes with the app and not with the monthly Android security update. Open the Play Store, search for Google Messages and install any update offered. If automatic updates are on, you probably have it already, but check phones that are rarely connected to Wi-Fi or have little free storage.

If your company manages Android phones, set a minimum version for Google Messages in your device management system. A phone with the latest Android patch can still run an outdated messaging app, so check app versions as well as the system version.

Source: [The Hacker News](https://thehackernews.com/2026/12/researcher-chains-rcs-attachment-flaw.html)
