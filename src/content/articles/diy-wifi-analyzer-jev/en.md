---
title: "DIY Wi-Fi analyser finds congestion and suggests fixes"
description: "Roni Bandini's tool uses a Linux board, a USB Wi-Fi adapter and scapy."
cover: "/images/library/lib-maker-solder-2/cover.webp"
coverAlt: "Home electronics workbench with tools and parts"
coverCredit: "Photo: James Bastow / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Electronics_workbench.jpg"
tags: [it-news, maker, electronics]
date: 2026-10-31 19:15
---

Maker Roni Bandini has built a do-it-yourself WiFi analyzer that listens to nearby networks, measures coverage and congestion, and suggests what to change. The device pairs a small Linux computer with a decision-making AI model called Jev. Donald Papp wrote about the JEV WiFi Analyzer for Hackaday on 31 October 2026.

https://www.youtube.com/watch?v=VluRIPXSZjU

## The hardware

According to the project's GitHub page, the analyzer runs on a ZimaBoard 2 single-board computer with Ubuntu Desktop and an Alfa AWUS036H USB WiFi adapter. The software switches the adapter into monitor mode automatically, so it can see traffic from all nearby networks without joining them.

## How it measures

A Python program steps through the WiFi channels one at a time. On each channel it uses scapy, a well-known packet manipulation library, to collect signal strength, the number of clients and the number of frames per second. In Hackaday's words, the device "passively monitors WiFi activity to measure and profile coverage, congestion, and suggest possible optimizations."

A terminal dashboard shows the current channel, frames per second, access points, average signal strength and observed clients. Each measurement window is also saved as a JSON file for later analysis.

## Where the AI comes in

The analysis is handed to Jev, a decision model from a company called TypeSafe, which the project calls through the OpenRouter service. Jev is not a chatbot. Hackaday notes that it "is completely unable to generate text or images" and "outputs only numbers representing bounded decisions."

For each window, the program asks Jev three typed questions and gets back structured answers:

- coverage quality, on a scale from dead zone to excellent signal
- congestion level: low, moderate, high or critical
- a recommended action: none, adjusting transmit power, changing the channel plan, or adding hardware

Python does the capture and the maths. Jev does the scoring and classification. Hackaday's author admits that the AI "isn't making particularly deep analyses," but the structured output is easy to act on.

## The limits

The project page is clear about its limits. The analyzer only looks at 2.4 GHz WiFi and is not a general spectrum analyzer. It hops between channels in turn, so it never watches all of them at once. Signal strength is measured at the adapter, so the results describe the spot where the device is placed. Each Jev request also costs a small amount through OpenRouter, and the dashboard keeps a running total.

## Why it is interesting

Most home WiFi problems come down to a crowded channel, a weak signal in one room or a router in the wrong place. Commercial tools exist, but this build shows how cheap hardware and a narrow, number-only AI model can turn raw radio data into a plain recommendation. The code is open source under the GPL-3.0 licence, and Bandini's demo video is in Spanish.

Also reported by [JevWiFiAnalyzer on GitHub](https://github.com/ronibandini/JevWiFiAnalyzer-).

Source: [Hackaday](https://hackaday.com/2026/10/31/diy-wifi-analyzer-sniffs-out-congestion-and-coverage-issues-suggests-fixes/), 31 October 2026
