---
title: "NFC chip in a toothbrush head used to unlock a MacBook"
description: "Circuit Helper read and rewrote the chip in a Philips Sonicare head with a PN532 reader and an ESP32-S3."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Close-up of an electronic circuit board"
coverCredit: "Photo: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-news, security, reverse-engineering]
date: 2026-11-13 20:15
---

The YouTube channel Circuit Helper has shown how the NFC chip from a Philips Sonicare electric toothbrush head can be reused to unlock a MacBook. Maya Posch covered the hack for Hackaday on 13 November 2026.

https://www.youtube.com/watch?v=aq0aTRG8YTE

## A chip in every brush head

Philips Sonicare brush heads contain a small NFC tag so the toothbrush can recognise which head is attached and track how long it has been used. According to Hackaday, the chip is an NXP NTAG213 and stores fields such as the brush type, its total runtime and its expected lifetime. Hackaday had covered hacking the same chip in 2023, when the goal was to reset the usage counter so the brush would stop asking for a replacement head.

## From toothbrush to key

In the video, Circuit Helper reads and writes the chip with a PN532 NFC reader connected to an ESP32-S3 microcontroller. The video also shows how to remove the chip and its antenna from the brush head, which Hackaday describes as easy. The result is a tiny, free NFC tag that is then used as a key to unlock an Apple MacBook. The article does not explain in detail how the reader is connected to the Mac or which unlock software is used.

As Hackaday puts it, unlocking the NTAG213 itself was already solved years ago, and the hard part was deciding what to do with it.

## A word on security

A simple NFC tag is convenient but not strong security. Basic tags like the NTAG213 can be read and copied with cheap hardware, so anyone who gets hold of the tag, or reads it briefly, may be able to clone it. Used as the only factor, it would be weaker than a good password. For a demo or for low-risk machines it is a clever trick, but sensitive computers need proper authentication.

## Readers' ideas

In the comments, readers suggested using PAM to do the same on Linux, mentioned other NFC keyboard-emulation tools, and pointed to a Home Assistant forum thread about Sonicare tags.

Also reported by [Hackaday's 2023 toothbrush hack](https://hackaday.com/2023/05/27/hacking-a-smart-electric-toothbrush-to-reset-its-usage-counter/).

Source: [Hackaday](https://hackaday.com/2026/11/13/using-a-toothbrushs-nfc-chip-to-unlock-a-computer/), 13 November 2026
