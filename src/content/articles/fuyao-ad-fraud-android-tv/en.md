---
title: "Fuyao ad fraud ring ran on cheap Android TV boxes"
description: "Bitsight says it used preinstalled apps, spoofed device IDs, AI-made websites and residential proxies."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Network switches with patch cables"
coverCredit: "Photo: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-news, security, malware]
date: 2026-07-31 15:45
---

Researchers at the security company Bitsight have uncovered an ad fraud operation that ran on cheap Android TV boxes and used AI tools and a children's coding program to build its fraud logic. Help Net Security reported the findings on 31 July 2026. Bitsight calls the operation Fuyao and estimates that it could earn up to about $40 million a year.

## How it was found

The investigation began with research by Pedro Falé into remote-management backdoors that come preinstalled on Android TV boxes. One of these backdoors used a domain that had expired. Bitsight's TRACE team registered it and started receiving data from the devices that still contacted it. Strangely, many of them identified themselves as phones from Xiaomi, Samsung, Huawei, Vivo and other brands. They were in fact TV boxes pretending to be phones.

## What Fuyao does

According to Bitsight, Fuyao combines preinstalled Android apps, spoofed device identities, AI-generated websites and residential proxy services to earn advertising money without the owners knowing. The boxes switch between two modes. When no HDMI cable is connected, and nobody is watching, they run ad fraud, loading websites and clicking on ads. When a cable is connected, they act as residential SOCKS5 proxies and route other people's traffic through the owner's home connection. Over a single day, at least one in six boxes showed both kinds of activity, and over a week one in four.

To find and click ads, the software uses Android accessibility services, a YOLO computer vision model and text recognition (OCR). Bitsight also found unused code for calling OpenAI's GPT-4o model through Azure, though it did not appear to be connected.

## Built with Blockly

The most unusual detail is how the fraud logic is written. The operators use Blockly, a drag-and-drop programming tool Google created to teach children to code. They build the steps visually, export them as JavaScript and upload them to cloud storage, where the boxes download them. Bitsight captured about 166 fraud modules over two runs, covering tasks such as opening a browser, clearing tabs and cache, navigating, finding ads and reporting telemetry. A developer comment, translated by Bitsight, says only a few skilled developers are needed to build the templates, which greatly reduces operating costs.

## The scale

The operators advertised a network of more than 120,000 devices, marketed as "AI digital humans". Bitsight's sinkhole saw about 38,000 unique MAC addresses in 24 hours, though that is not an exact count of infected boxes because spoofed identities can change. Bitsight estimates earnings of $1 to $1.25 per device per day. Publisher accounts used to collect payouts were linked to shell companies in Hong Kong and Singapore and to Google AdSense and Taboola accounts.

## Why it matters

Cheap, unbranded Android TV boxes have repeatedly been found with malware or backdoors installed at the factory. The buyer cannot easily see what the device does in the background. Security researchers generally advise buying streaming devices from known brands with Google Play Protect certification.

Also reported by [The Hacker News](https://thehackernews.com/2026/07/cheap-android-tv-boxes-pose-as-phones.html).

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/07/31/fuyao-ad-fraud-botnet-android-tv-boxes/), 31 July 2026
