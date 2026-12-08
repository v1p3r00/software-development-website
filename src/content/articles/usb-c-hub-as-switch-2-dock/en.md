---
title: "Flashed USB-C hub works as a Nintendo Switch 2 dock"
description: "Nozomi made a hub complete the dock's DisplayPort handshake for TV mode. HDR looked washed out and VRR did not work."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Close-up of an electronic circuit board"
coverCredit: "Photo: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-news, security, reverse-engineering, gaming]
date: 2026-11-12 17:15
---

A blogger known as Nozomi has turned an ordinary USB-C hub into a working dock for the Nintendo Switch 2 by reflashing its firmware. Al Williams covered the hack for Hackaday on 12 November 2026.

## Why a normal hub does not work

Nozomi travels with a Switch 2 and found the official dock too bulky to carry. Small USB-C hubs with HDMI or DisplayPort outputs would be a natural replacement, but they do not work with the console out of the box. In Hackaday's words, the hub "won't work" without "a little hacking, anyway."

## Finding the missing step

The first tests showed that much already worked. The hub charged the Switch, so USB Power Delivery negotiation was fine. A protocol sniffer showed that DisplayPort initialisation also happened. What was missing was Nintendo's proprietary protocol, an extra handshake the console expects from its own dock before it switches to TV mode.

After the hub was flashed with modified firmware, it completed that handshake and the Switch 2 entered TV mode. A patch was needed for a different chip in the hub as well. Hackaday does not name the hub's make or model or describe the handshake in detail.

## HDR and remaining problems

At first, HDR images looked washed out, which Nozomi suspected was caused by a mismatched colour space. Another flash forced the correct colour tag for HDR on a TV. According to a reader comment, that fix applies to the hub's HDMI output but not to its DisplayPort output, for which no HDR patch exists yet. Variable refresh rate does not work.

The details are in a post on Nozomi's blog. Hackaday says its authors could not find the patch code, but a reader linked a GitHub project called switch2-hub-patcher.

## Why it matters

Console makers often lock accessories to their own hardware with proprietary checks. Work like this shows that the barrier can be a short handshake rather than real hardware differences, and gives travellers a lighter option. Flashing a hub's firmware carries some risk, though, and could leave it unusable if something goes wrong.

Also reported by [Nozomi's blog](https://blog.nozomi.space/posts/sw2_dock/).

Source: [Hackaday](https://hackaday.com/2026/11/12/usb-c-hub-or-nintendo-switch-2-dock-relax-its-both/), 12 November 2026
