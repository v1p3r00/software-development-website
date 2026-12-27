---
title: "Lexar unveils SD 9.0 memory cards with PCIe Gen4 that can boot a device and guard its data"
description: "The full-size and microSD cards target robots, cars and small computers. The interface tops out at 1.97 GB/s, but price and capacities are not known."
cover: "/images/library/lib-creative-camera-2/cover.webp"
coverAlt: "Compact mirrorless camera with a zoom lens"
coverCredit: "Photo: Petar Milošević / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Panasonic_Lumix_DMC-G80.jpg"
tags: [it-news, hardware, storage, memory-cards]
date: 2026-12-27 07:13
image: /articles/lexar-sd-9-memory-cards/share.jpg
---

Lexar has unveiled memory cards built to the SD 9.0 standard, in both full-size and microSD formats. The company showed them on December 23, 2026 at its 30th anniversary event in Zhongshan, China, according to the Chinese outlet Lei Technology. Notebookcheck, citing that report, describes them as the first of their kind in the world.

The cards are aimed at connected devices, robots and cars. Lexar has not announced capacities, prices or a date when they will go on sale.

## How fast they can be

The cards use a controller that Lexar developed itself and a single PCIe Gen4 lane. The theoretical limit of that connection is 1.97 GB/s, about twice as much as one PCIe Gen3 lane.

This is the limit of the connection. No measured speed is available. Real reading and writing will be slower, and Lexar has not published test results. For comparison, SanDisk rates its 512GB microSD Express card at up to 880 MB/s for reading, and Samsung gives 800 MB/s for its 256GB model.

Heat is one reason why faster cards have been slow to arrive. A memory card is tiny and has little room to get rid of it.

## Security is the main change

PCIe Gen4 came to the SD standard with version 8.0. Version 9.0 followed in 2022 with the same maximum speed and added functions for cards that work permanently inside a device. The Lexar cards support three of them:

- **Boot:** compatible hardware can start its operating system directly from the card.
- **TCG Storage:** access rights control who can reach sensitive data on the card.
- **RPMB:** a protected area answers only to verified requests, which makes tampering harder.

Lei Technology names several uses. Small computers of the Raspberry Pi type often keep the system, logs and data on one card. Robots could receive new firmware, or return to an older version, by swapping or rewriting a card. Event data recorders in cars need storage that is hard to alter after an accident.

## Cards as extra memory for AI

Lexar is also studying whether a fast card could take over some of the data that AI models normally keep in a device's working memory. One example is the KV cache, where a language model stores what it has already processed in a conversation.

That is research for now. Lei Technology points out that even at around 2 GB/s a card is far slower than the memory on the board, so it could ease the pressure but not replace the chips.

## What it means for you

There is no reason to wait for these cards if you need one for a camera, a phone or a handheld console today. The new speed and security functions work only in devices that support them, and an older reader will not get faster because of a new card.

They are more interesting if you build devices around small computers. A card made to boot a system and protect its data would suit that work better than a card designed for photos. Before you plan a product around one, wait for the capacities, the price and independent tests of speed and temperature.

Sources: [Notebookcheck](https://www.notebookcheck.net/Lexar-launches-SD-9-0-memory-cards-with-PCIe-Gen4-interface-for-AI-devices.1488473.0.html), [Lei Technology](https://www.leikeji.com/article/81373)
