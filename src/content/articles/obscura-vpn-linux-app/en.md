---
title: "Obscura VPN releases a Linux desktop app"
description: "Traffic enters through Obscura and exits through Mullvad."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Developers working on laptops at a hackathon"
coverCredit: "Photo: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-news, linux, privacy, apps]
date: 2026-09-22 20:15
---

Obscura VPN has released a native desktop app for Linux, so users no longer need to set up WireGuard configuration files by hand. The service, founded by former Bitcoin Core contributor Carl Dong, routes traffic through two separate companies so that neither sees the whole picture. OMG! Ubuntu reported on the app on 22 September 2026.

## Two hops, two companies

Obscura uses a two-hop design. Obscura itself is the entry node, which sees the user's real IP address but not the sites they visit. The exit node is run by Mullvad, another VPN provider, which sees the websites but not who is visiting them. The idea is that a single company can no longer link a person to their browsing, even if it wanted to. Obscura calls itself "the first VPN that can't log your activity."

## Hiding the VPN itself

The Linux app also supports a QUIC-based protocol that disguises VPN traffic as HTTP/3 web browsing. This can help on networks that block or slow down known VPN protocols, such as some corporate, hotel or national networks.

## Privacy in sign-up and payment

Users sign in with a randomly generated account number, without an email address or other personal details. Payment is possible in Monero, in Bitcoin over the Lightning network or by card through Stripe. The service costs around $8 a month, with no free tier. Obscura has also relicensed its code from the PolyForm Noncommercial licence to the GPLv3, which makes it fully open source.

## Linux support

The app officially supports Ubuntu 24.04 LTS and newer, Pop!_OS 24.04 and Linux Mint 22.3. It runs only on Intel and AMD processors, with no Arm build yet. Installation works by adding Obscura's Deb repository package and then running `sudo apt install obscura`.

## Why it matters

Most VPN services ask users to trust a single company with both their identity and their traffic. Splitting those roles between two providers reduces how much any one of them can know, although users still have to trust that the two do not share data. A native Linux client with a stealth protocol and an open-source licence makes the service easier to check and use for Linux users, who are often left with command-line tools or no client at all.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/obscura-vpn-linux-app), 22 September 2026
