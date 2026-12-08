---
title: "Reverse-engineered DisplayLink driver is back despite Synaptics' legal threats"
description: "The Rust driver Vino is online again with some code removed. Its developer disputes Synaptics' patent claims."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Close-up of an electronic circuit board"
coverCredit: "Photo: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-news, security, reverse-engineering, linux]
date: 2026-12-05 23:15
---

Vino, an open-source Linux driver for DisplayLink USB docks that its developer built by reverse engineering, is back online with some code redacted. Developer Mike Lothian is now challenging the patent claims that Synaptics, which owns DisplayLink, has used to try to stop the project. Phoronix reported on the return on 5 December 2026.

## What Vino is

DisplayLink chips sit in many USB docks and adapters. The computer compresses the picture, and the chip in the dock decodes it for an HDMI or DisplayPort screen. On Linux, DisplayLink support consists of closed-source software plus an open-source kernel module called EVDI. Vino, written in Rust with help from the AI coding tool Claude Code, was meant to replace both, and Lothian hoped it could eventually become a mainline kernel driver. He first posted it to the kernel mailing list in June 2026, and version 3 followed on 26 August.

## The legal fight

According to It's FOSS, a Synaptics employee said in July that rewriting EVDI in Rust was not the concern. The protocol and codec were, because Synaptics believes its patents cover them. On 17 August the company sent a cease-and-desist letter asking Lothian to stop development and withdraw his submissions. An appendix listed more than 125 patents without saying which applied. Later letters said Synaptics would seek 25,000 dollars for preparing claim charts, an amount that would rise each week, and that it would grant no licence or promise not to sue.

The claim charts point to two UK patents, GB2484736 and GB2485613. The first covers sending compressed display data over general transports such as USB. The second covers a display controller that receives such data, stores it in a frame buffer and decompresses it.

## Lothian's answer

In his latest message to Synaptics, copied to the mailing list, Lothian wrote: "I'm writing to ask you to reconsider your position on Vino before I start challenging your patents." He asks for a written commitment, such as a royalty-free licence or a covenant not to sue, covering Vino and its users. He argued that "Letting a hobbyist's open-source driver go ahead costs you far less." He does not believe the escalating payment demand is legal or enforceable in the UK.

If Synaptics does not reply by Friday 18 December, Lothian says he will challenge both patents at the UK Intellectual Property Office. The case is a test of how far a hardware vendor can go to stop independent drivers for its chips.

Also reported by [It's FOSS](https://itsfoss.com/news/synaptics-vino-fiasco/).

Source: [Phoronix](https://www.phoronix.com/news/Vino-Driver-Redacted-Back), 5 December 2026
