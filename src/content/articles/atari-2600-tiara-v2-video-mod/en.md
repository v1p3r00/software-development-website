---
title: "TIARA v2 gives the Atari 2600 S-Video and composite output for about $26"
description: "The small board from TheRetroChannel takes the picture directly from the console's video chip. The second version fixes the blurred pixels of the first one."
cover: "/images/library/lib-maker-space-2/cover.webp"
coverAlt: "Soldering stations set up for a hackerspace workshop"
coverCredit: "Photo: Dbrgn / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Soldering_stations_at_Coredump_Hackerspace.jpg"
tags: [it-news, maker, retro-gaming, atari]
date: 2026-12-27 07:00
image: /articles/atari-2600-tiara-v2-video-mod/share.jpg
---

The Atari 2600 can get a cleaner picture on newer screens with a small add-on board called TIARA. The second version, made by TheRetroChannel, adds S-Video and composite output to the console and sells for $25.67. Hackaday covered it on December 26.

The Atari 2600 originally sends its picture as a radio signal, the way an old TV antenna did. Many modern televisions handle this poorly or not at all, and each conversion makes the image worse.

## How the board works

TIARA is soldered to the underside of the TIA, the chip that creates the picture in the Atari. It takes the video signal right there, before the console turns it into a radio signal, and sends it to new connectors on the case.

The board provides S-Video, composite video and mono sound. S-Video usually looks sharper because it carries brightness and color separately. Both video outputs can be used at the same time, and the original antenna output keeps working.

## What the second version fixes

The first TIARA had a timing problem that blurred pixels. According to Hackaday, version 2 replaces the high-speed buffer with an edge-triggered flip-flop, a circuit that passes on the signal only at a precise moment. That sharpens the pixels and also evens out small differences between individual TIA chips.

The new version comes with a plug-in cable set that fits only one way round. Two solder jumpers allow fine adjustment. One filters S-Video, and the other strengthens the color signal of the composite output.

## Which consoles it fits

There are NTSC and PAL versions, so choose the one that matches your console. The seller provides separate guides for the models with six switches, those with four, and the later Junior.

There are exceptions:

- It does not fit the rare late Junior in which a single chip replaces the TIA and two others.
- French SECAM consoles and South American PAL-N and PAL-M models have not been tested.
- Some games can still cause trouble on modern screens. The seller says that is due to how those games were programmed.

## What you need for the job

This is a soldering project inside a console that is decades old. You remove the case and the metal shielding, and some models also need a resistor removed or replaced. The seller warns that getting the first pin wrong can damage the console or the board.

Sockets and cables are not included, so you also need to buy them and find a place for them on the case. A video guide covers all models.

## What it means for you

If your Atari 2600 works but you no longer have a TV that suits it, this is a fairly inexpensive solution. Check that your television or converter still has an S-Video or composite input, as many new sets lack both.

TheRetroChannel ships from Australia. EU buyers pay tax and duties on delivery, and shipping to Germany and Italy was not available when this article was written. If you have never soldered, practice on something else first or ask a repair shop that works with retro consoles.

Sources: [Hackaday](https://hackaday.com/2026/12/26/improving-atari-video-output-by-several-decades/), [Lectronz](https://www.lectronz.com/products/tiara-atari-2600-s-video-and-composite-mod-v2)
