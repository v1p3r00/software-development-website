---
title: "Researchers open up Wi-Fi distance measurement on the cheap ESP32-C3 chip"
description: "A talk at the 40C3 congress showed how to read nanosecond Wi-Fi timestamps that the closed firmware keeps hidden. The code is open source."
cover: "/images/library/lib-maker-solder/cover.webp"
coverAlt: "Electronics workbench with a soldering station"
coverCredit: "Photo: Windell Oskay from Sunnyvale, CA, USA / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Soldering_workbench.jpg"
tags: [it-news, reverse-engineering, wifi, security]
date: 2026-12-29 07:04
image: /articles/esp32-c3-wifi-distance-40c3/share.jpg
---

Security researchers have found a way to read the precise Wi-Fi timestamps inside the ESP32-C3, a low-cost chip used in many smart home and hobby devices. Daniel von Kirschten and maxdos presented the work on the first day of the 40th Chaos Communication Congress (40C3), Hackaday reported on December 28, 2026. With such timestamps, two devices can estimate how far apart they are.

## How Wi-Fi can measure distance

Radio waves travel at the speed of light, about 30 cm in one nanosecond. If two devices record exactly when a message was sent and received, the travel time gives the distance.

Wi-Fi has a standard function for this called Fine Timing Measurement, or FTM. One device sends a message with a time mark and the other replies with its own. On the ESP32-C3, the manufacturer's firmware does the calculation. Developers get an estimated distance, while the original time data stays hidden in closed software.

## What the researchers changed

The team took the Wi-Fi software apart to understand how it handles time. According to their paper, the chip produces accurate timestamps for ordinary Wi-Fi frames as well, not only for FTM messages. They wrote an extension that makes this data available to any program.

That gives developers more freedom. They can filter the measurements in their own way, put their own content in the messages and add cryptographic checks. Hackaday also suggests indoor positioning, where several receivers at known places listen for the same signal.

The paper is titled "Timestamps Unchained" and appeared at the ACM WiSec '26 conference in July 2026. The authors include researchers at the Technical University of Munich.

## The demonstration

At the congress the team showed a system that unlocks something when the right device is near, similar to unlocking a computer with an Apple Watch. The aim is for each side to prove who it is and that it is really close.

Distance matters here because simple wireless keys can be fooled by relaying their signal over a longer path. A measured travel time is harder to fake, since a detour makes the signal arrive later.

## Accuracy and limits

A resolution of one nanosecond corresponds to about 30 cm. That is the size of one step in the data and does not mean every result is that accurate. The paper is more careful: with a clear line of sight, it says decisions with "meter-level granularity" are possible. Walls, people and reflections make measurements harder.

The software is research code. Its description calls some of the scripts chaotic, and serial communication is not fully reliable. In the unlock demo it can take up to 30 seconds before a larger distance shows in the graph. You need at least two ESP32-C3 boards to try it.

## What comes next

According to Hackaday, the researchers are now studying other chips, including the Broadcom parts found in most Android phones. If that works, phones could take part without additional hardware. No date has been given.

## Why it matters for your business

Nothing needs patching here. The work reveals a hidden function and does not describe an attack on your devices. It is interesting if you develop access control, asset tracking or smart devices, because the boards are cheap and the code can be inspected.

Do not base a real door lock on this demo. Treat proximity as one signal among several, keep a second check such as a PIN, and test in the building where the system will be used.

Sources: [Hackaday](https://hackaday.com/2026/12/28/40c3-liberating-distance-measurement-on-the-esp32-c3/), [Technical University of Munich](https://www.sec.in.tum.de/i20/publications/timestamps-unchained-toward-secure-distance-bounding-on-commodity-wi-fi-hardware), [project code](https://github.com/tum-itsec/timestamps-unchained)
