---
title: "Messenger warns about risky links without seeing what you clicked"
description: "Meta's Advanced Browsing Protection flags harmful sites opened from chats."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "CCTV cameras on the edge of a roof"
coverCredit: "Photo: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-news, security, privacy]
date: 2026-03-10 17:45
---

Meta has added Advanced Browsing Protection to Messenger, a feature that warns users about dangerous links opened from a chat without Meta learning which links they clicked. Help Net Security reported the feature on 10 March 2026, based on a technical post on Meta's engineering blog.

## The problem it solves

Malicious websites shared in chats can steal passwords, collect personal data or install malware. Messenger already offers Safe Browsing, which uses models on the device to spot suspicious sites. Advanced Browsing Protection goes further by checking links against "a continually updated watchlist of millions more potentially malicious websites," according to Meta.

The difficulty is that Messenger chats are end-to-end encrypted. Meta cannot see the content of messages or the links inside them, so it cannot simply scan links on its servers. Sending every clicked link to Meta for checking would undermine the privacy that encryption is meant to protect.

## How it works

Meta's answer is a privacy-preserving query system based on private information retrieval, a family of cryptographic techniques that let a device look something up in a server's database without revealing what it asked for. As described by Help Net Security, the process runs in five steps:

1. The app converts the URL into a bucket identifier, using fixed rules that group many addresses together.
2. It creates blinded cryptographic queries for parts of the link, which hide the original address.
3. The encrypted queries go to Meta's server, which returns encrypted data for the whole bucket.
4. The device decrypts the response and does the final comparison locally.
5. If the link matches the blocklist, Messenger shows a warning before the website opens.

Because the server only sees a bucket shared by many sites and blinded queries, it cannot tell which specific link was opened. Meta describes the approach as using "cryptography and secure computing techniques."

## How to turn it on

Users can find the setting under Menu, then Settings, then Privacy and safety. Under Security, the Safe browsing section contains the Advanced browsing protection switch, which can be turned on or off. If the option does not appear, Help Net Security suggests updating the app.

## Why it matters

Messaging apps are a common route for phishing and scam links, and end-to-end encryption makes server side protection harder. Meta's design shows one way to combine large threat lists with strong privacy. Similar private lookup techniques are used elsewhere in the industry, for example for checking passwords against breach lists without revealing the password.

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/03/10/messenger-advanced-browsing-protection/), 10 March 2026
