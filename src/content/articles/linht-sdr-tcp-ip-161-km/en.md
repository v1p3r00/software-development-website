---
title: "Handheld SDR sends TCP/IP 161.7 km over the mountains"
description: "Vlastimil Slinták's FART protocol ran on a LinHT radio with 2 W and Yagi antennas."
cover: "/images/library/lib-maker-arduino-2/cover.webp"
coverAlt: "Arduino board wired to a breadboard"
coverCredit: "Photo: Valerio Bozzolan / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Linux_Day_Ivrea_2021_-_talk_FabLab_Arduino_sensore_qualit%C3%A0_aria.jpg"
tags: [it-news, maker, electronics]
date: 2026-11-28 23:15
---

Radio amateurs from the M17 project have sent TCP/IP traffic 161.7 km between hilltops in Czechia and Austria using two handheld software-defined radios with 2 W of power. Vlastimil Slinták (OK5VAS) described the test on 27 November 2026, and Tyler August covered it for Hackaday a day later.

## The link

Slinták set up on the Mokrá lookout tower near Brno. Andreas (OE3ANC) was on the Reisalpe in Lower Austria, southwest of Vienna. Both used LinHT Rev C handhelds, which are built around the SX1255 transceiver, on 437 MHz in the 70 cm amateur band, each with a Yagi antenna. According to the project post, the Leiser Berge hills partly block the first Fresnel zone at around 80 km, so the path was far from ideal.

## FART

The traffic used FART, short for Fast Amateur Radio Transport. It carries IP packets over the air, and Linux sees it as an ordinary network interface. Hackaday notes that the modem shows up on a laptop as a USB network adapter. Narrow profiles use 25 kHz with modulations from GMSK up to 256-QAM, and measured 14 to 88 kbit/s on the bench. Wide profiles use about 110 kHz and reached 142 to 400 kbit/s.

In the field the team saw about 12 and 25 kbit/s on the narrow profiles and 142 kbit/s on the wide 16-QAM profile. The median ping round trip on that profile was 121 ms. The team tested ping, netcat messaging and Quake III. Over the full distance the game was only usable as a chat client because of lag. The post also found that USB charging added noise: GMSK needed about 5 dB more signal for the same frame loss with the charger on.

## What comes next

The code is not public yet. "We'll publish the code as open source, along with the protocol documentation and test results, when it's ready to share," the post says. Support for a Raspberry Pi with an SX1255 HAT is planned, so others can try FART without a LinHT, which is not widely available yet.

Also reported by [M17 Project](https://m17project.org/2026/11/27/tcp-ip-over-the-air-with-linht/).

Source: [Hackaday](https://hackaday.com/2026/11/28/farting-packets-over-the-mountains-with-linht-sdr/), 28 November 2026
