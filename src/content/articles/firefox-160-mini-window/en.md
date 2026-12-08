---
title: "Firefox 160 adds a floating mini window"
description: "The beta option keeps a tab or part of a page in an always-on-top window."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, open-source, web]
date: 2026-11-10 02:15
---

Mozilla has released Firefox 160, which adds a test version of Mini Window, a floating mode that keeps a whole tab or just part of a page always on top of other windows. Joey Sneddon covered the release for OMG! Ubuntu on 9 November 2026.

## Mini Window

Mini Window is labelled beta, and Mozilla is asking for feedback. To use it with a whole tab, users right-click the tab, open Move Tab and choose Move to Mini Window. The tab becomes a small, resizable, always-on-top window with an address bar and navigation buttons that hide automatically. A toolbar button can also be added. The more unusual option is to pop out just one part of a page: right-click, choose Move Section to Mini Window and draw a box around the area. Mozilla says the feature is "useful when you're multitasking and need to keep a few sources of information in view at once," for example a live score, a chat or a reference page while working in another app.

## Other changes

Picture-in-Picture video windows get a playback speed button from 0.25x to 2x, shown when the window is large enough. The address bar now offers "Paste and Search" for plain text and keeps "Paste and Go" for web addresses. History entries can be dragged from the sidebar onto the tab bar to open them. Firefox adds support for Matroska (MKV) video with FLAC, MP3 or PCM audio, and real-time speech-to-text through the SpeechRecognition Web Speech API. Users can block sites from asking to handle mailto and similar links. On macOS, WebGL now runs on Apple's Metal API.

Fixes improve contrast between the domain name and the rest of the address, touch-screen text selection and cursor placement, and freezes during sign-in on company intranet sites that use NTLM or Kerberos. As usual, the release includes a batch of security fixes, listed in advisory mfsa2026-125.

## Getting it on Linux

Firefox's own binary builds update automatically. Ubuntu users get the update in the background from the Snap Store, and other distributions deliver it through their usual package repositories.

## Why it matters

Floating windows have mostly been limited to video in browsers. Letting any part of a page stay on top is a small but practical addition for people working across several apps.

Also reported by [Mozilla security advisory](https://www.mozilla.org/en-GB/security/advisories/mfsa2026-125/).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/firefox-160-released-mini-window), 10 November 2026
