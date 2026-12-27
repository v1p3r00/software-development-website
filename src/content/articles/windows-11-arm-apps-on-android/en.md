---
title: "PocketNT runs Windows 11 Arm programs on Android phones without root or a virtual machine"
description: "The open-source app starts Notepad++, 7-Zip and Edge on some phones. It is a very early version with slow graphics and no protection between programs."
cover: "/images/library/lib-mobile-android/cover.webp"
coverAlt: "Three Android smartphones"
coverCredit: "Photo: Samsung Galaxy Note 10 & Google / Wikimedia Commons, CC BY 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Android_phones.jpg"
tags: [it-news, software, android, windows-11]
date: 2026-12-27 07:21
image: /articles/windows-11-arm-apps-on-android/share.jpg
---

A new open-source app called PocketNT runs Windows 11 programs directly on Android phones. It needs no root access, no virtual machine and no emulation. The developer, who goes by Everett, released the first public version on December 25, 2026, and two updates followed within hours, Notebookcheck reported.

It works only with programs built for Arm processors, the type of chip used in phones. Ordinary Windows programs for Intel and AMD computers do not run, and Everett has no plans to add them.

## How it works

A Windows program expects to find the core of the Windows system, called the kernel, and asks it for files, memory or a window on the screen. PocketNT takes over that role. It loads the program and Microsoft's own system files as Android processes and answers their requests.

Because the phone's chip understands Arm programs directly, nothing has to be translated. Everett says the inspiration was iDroid, a project that brings iOS software to Android.

The app itself contains no Windows files. Version 0.1.2 downloads Windows 11 Pro for Arm from Microsoft, which is about 4.5 GB in English.

## What runs and where

According to the release notes, Notepad++, 7-Zip, PuTTY, PowerShell and Microsoft Edge work. Everett tested the app only on a Pixel 10 Pro and in an Android emulator. Reports from users vary:

- On a Galaxy S25, everything the owner tried worked.
- A Xiaomi 14 owner also reported success.
- A Poco X7 Pro suffered from heavy lag and froze at times.
- A Redmi Note 9 Pro Max showed only a blank blue screen.

In another report, Edge needed about 20 seconds to open. On the Galaxy, Xiaomi and Poco phones the graphics chip could not be used, so the processor draws everything. Programs with 3D graphics are slower because of that.

## What is missing

The Microsoft Store apps and the Windows Settings app do not work, and many Arm programs do not start yet.

Security deserves the most attention. Windows normally keeps programs apart from each other, and PocketNT does not enforce that separation. The developer advises against running software you do not trust.

The requirements are a 64-bit Arm chip, Android 12 or later, about 11 GB of free storage and a Windows 11 license. Phones that use memory pages of 16 KB cannot run it.

## What it means for you

For now this is something to try out of curiosity, on a spare phone if you have one. Do not sign in to your bank or work accounts in Edge inside PocketNT, because the protection you know from a normal PC is missing. Download the app only from the developer's official page.

If you need one Windows program while traveling, a remote connection to your own PC is more dependable today. It also runs Intel and AMD programs, which PocketNT cannot.

The idea is still worth following. Many phones can be connected to a monitor and a keyboard, and a phone that runs a few real desktop programs could replace a laptop on short trips. The next things to look for are working graphics acceleration and a longer list of programs that start.

Source: [Notebookcheck](https://www.notebookcheck.net/Open-source-app-runs-Windows-11-Arm-programs-on-Android-phones-without-emulation-or-root.1488678.0.html)
