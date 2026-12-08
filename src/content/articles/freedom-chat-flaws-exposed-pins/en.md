---
title: "Freedom Chat flaws exposed users' phone numbers and PINs"
description: "The company reset PINs and shipped a fixed app."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "CCTV cameras on the edge of a roof"
coverCredit: "Photo: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-news, security, privacy, mobile]
date: 2025-12-11 23:15
---

Security flaws in Freedom Chat, a messaging app that promises to keep users' phone numbers private, exposed users' phone numbers and the PINs that protect the app. TechCrunch reported the problems on 11 December 2025. They were found by security researcher Eric Daigle, who published the findings in a blog post.

## A private messenger with leaks

Freedom Chat was released in June 2025 and markets itself as a secure messenger. Its founder is Tanner Haas. The app has no public way to report security vulnerabilities, so TechCrunch contacted Haas by email about Daigle's findings.

## Phone numbers by guessing

The first flaw was in the servers. They let anyone send millions of guessed phone numbers to check which ones were registered with the app. According to Daigle, this exposed close to 2,000 users who had signed up since the launch. Daigle compared the technique to one described in November by researchers at the University of Vienna, who matched phone numbers against WhatsApp's servers and collected data on about 3.5 billion accounts.

## PINs in the network traffic

The second flaw involved PINs. Using an open-source tool for inspecting network traffic, Daigle found that the app sent the PINs of all other users in the same public channel, even though the PINs were not visible in the app itself. Every new user is automatically subscribed to the default channel, so anyone in it had their PIN broadcast to everyone else. According to Daigle, knowing a PIN could let someone open the app on a stolen phone.

## The fix

Haas confirmed that the company reset all user PINs and released a new version of the app. It is also removing places where phone numbers were sometimes visible and has added stricter rate limits on its servers to stop mass guessing. An app store update note said: "A critical reset: A recent backend update inadvertently exposed user PINs in a system response."

The company said no messages were at risk, because Freedom Chat does not support linked devices and conversations were therefore never accessible. TechCrunch noted that Haas had earlier pulled another app, Converso, from the app stores after security flaws exposed users' private messages.

Source: [TechCrunch](https://techcrunch.com/2025/12/11/security-flaws-in-freedom-chat-app-exposed-users-phone-numbers-and-pins/), 11 December 2025
