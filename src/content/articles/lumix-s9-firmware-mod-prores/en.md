---
title: "Open-source mod unlocks internal ProRes and 100p open gate on the Lumix S9"
description: "The MIT-licensed lumix-s9-mod patches the camera's RAM, not its firmware, to add ProRes, All-Intra and new open gate modes. It works only on firmware 2.1."
cover: "/images/library/lib-creative-camera-2/cover.webp"
coverAlt: "Compact mirrorless camera with a zoom lens"
coverCredit: "Photo: Petar Milošević / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Panasonic_Lumix_DMC-G80.jpg"
tags: [it-news, creative-tools, reverse-engineering]
date: 2026-12-17 07:02
image: /articles/lumix-s9-firmware-mod-prores/share.jpg
---

An independent developer has published an open-source modification that unlocks video modes Panasonic never shipped on the Lumix S9, its compact full-frame camera. The project, called lumix-s9-mod, adds internal ProRes recording, high-bitrate All-Intra codecs and a full-frame 3K open gate mode at up to 100 frames per second. CineD reported on the mod on Wednesday, 16 December. The developer goes by the name wlxz-v and has released the code on GitHub under the MIT license.

The mod works only on the DC-S9 running firmware version 2.1. The toolkit checks the camera's version before writing anything and stops if it does not match.

## What it unlocks

According to CineD's reading of the developer's documentation, the mod offers:

- 42 ProRes 422 and ProRes 422 HQ modes in FHD, 4K and C4K.
- 43 All-Intra entries at 200 to 800 Mbps, in 10-bit 4:2:2.
- 6K and 4K CinemaScope modes.
- Full-frame 3K open gate at 50p, 60p and 100p.
- An option to turn off in-camera noise reduction and sharpening.

A test clip shown by CineD was recorded in C4K ProRes at 25p, 10-bit 4:2:2, at 818 Mbps. For comparison, the stock S9 offers 6K and 4K open gate only up to 30p, and 4K at 60p only with an APS-C crop.

The GitHub README is more cautious in its own tally. It lists 14 verified modes plus one more mode that has not been filmed yet, and describes sixteen H.264 4:2:2 branches as untested, with two of them marked as passing.

## How it works

The mod does not flash new firmware. The user starts the camera in a service mode at power-on and connects it to a computer over USB. A tool then opens a serial console and writes patches into the camera's working memory. According to the README, nothing is written to flash, eMMC or EEPROM. Removing the battery for about five seconds clears the patches and returns the camera to stock.

CineD describes a web activator that runs in Chrome or Edge through WebUSB and WebSerial and can install up to 15 modes. The tools compare target memory addresses against the stock bytes and stop if anything differs. The toolkit does not include Panasonic firmware: owners have to extract the needed partition images from the official 2.1 firmware themselves. CineD says the methods are credited to Lightbulb, LoredCast's project for the Lumix S5 II.

## Risks and warranty

The developer calls part of the repository "experimental and untested." The README warns that experimental branches can freeze the live view, lock up when recording starts, stop after one to three seconds, produce green edges or unindexed files, or loop at boot. The recovery step is always the battery pull. The README says this avoids bricking the camera, but footage can be lost.

CineD calls the mod "an unofficial research project, not a Panasonic product." The outlet says Panasonic told it in November that it "cannot recommend firmware hacks." CineD also points to FUJIFILM, which has warned that modified cameras can lose their warranty. Its advice is blunt: "Do not try this on a camera you need for a paid job tomorrow."

## What it means for you

If you own a Lumix S9 on firmware 2.1, the mod could give you ProRes and higher frame rates that normally require a more expensive body. The patches are temporary, but the risk is real: crashes, lost clips and a possible warranty dispute. Test on a spare card, keep important shoots on stock settings, and do not update the camera's firmware if you want to keep using the mod.

Source: [CineD](https://www.cined.com/lumix-s9-firmware-mod-adds-internal-prores-and-full-frame-open-gate-at-100p/), [GitHub: lumix-s9-mod](https://github.com/wlxz-v/lumix-s9-mod)
