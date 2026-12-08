---
title: "Hisense TV keeps tracking viewing with personalised ads off"
description: "A teardown of a UK 55U65QEVS on VIDAA U09.60 found it still sends content fingerprints to an ad company."
cover: "/images/library/lib-security-cctv/cover.webp"
coverAlt: "Surveillance camera on a pole"
coverCredit: "Photo: Holzklöppel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Surveillance_camera_in_K%C3%B6nigsdorf.jpg"
tags: [it-news, security, privacy]
date: 2026-12-05 21:45
---

A Hisense smart TV kept sending data about what was on screen to an advertising company even after its owner turned off personalised ads, according to a teardown by software engineer Gabriel Werneck. He published his findings on GitHub, and Help Net Security's Sinisa Markovic reported on them on 7 December 2026.

## What the TV sends

Werneck rooted a UK Hisense 55U65QEVS running VIDAA U09.60, the operating system Hisense uses on its sets. He found automatic content recognition (ACR) software from Nexxen, the ad company formerly known as Tremor and Unruly. Nexxen runs VIDAA's ad sales in North America and holds exclusive rights to its viewing data.

About every 2.7 seconds, the TV sent Nexxen a batch of audio fingerprints together with its device ID and the name of the app on screen. Nexxen answered with a match and a genre. When Werneck checked the fingerprints against the soundtrack of an open-source film, they matched 88 percent of the TV's output. The device ID stays the same and is tied to the TV's login.

Because the system works on sound, it could cover more than built-in apps. "Because it listens to the sound output, it doesn't care where the picture comes from," Werneck wrote. He believes it would also capture HDMI sources such as game consoles, although his captured traffic came from a test video, not from an HDMI input.

## Two separate switches

The key finding concerns the settings. Turning off personalised ads did not stop the traffic. It stopped only when Werneck withdrew consent for a feature called "Enhanced Viewing Service." "Watch out for the trap I fell into: Personalised Ads and the tracking are separate switches," he warned. Even then, the tracking program kept running in the background without sending data, and he cautions that an update or a re-ticked box could turn it back on.

He also found a voice service that keeps the built-in microphone open, though he saw no outgoing traffic from it. "Still, it's a microphone in the living room that's always being read," he noted. A Hisense logging service reports app activity labelled with the serial number, MAC address and device ID. "None of this is accidental," Werneck added.

## Context

Nexxen's ad sales deal with VIDAA reportedly runs until at least 2029, and the company reportedly invested about 60 million dollars in VIDAA. A year earlier, the Texas Attorney General [sued Hisense, Samsung, LG, Sony and TCL](https://www.texasattorneygeneral.gov/news/releases/attorney-general-paxton-sues-five-major-tv-companies-including-some-ties-ccp-spying-texans) over ACR, and a temporary restraining order was issued against Hisense. Owners who want to limit tracking should look for the Enhanced Viewing Service setting, not only the ad settings.

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/12/07/hisense-tv-tracking-vidaa/), 7 December 2026
