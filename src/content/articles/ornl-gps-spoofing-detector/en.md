---
title: "ORNL builds a portable detector for GPS spoofing"
description: "It spots fake signals in real time, even in a moving vehicle."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Network cables plugged into a switch"
coverCredit: "Photo: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-news, security, science, networking]
date: 2026-04-30 12:45
---

Researchers at Oak Ridge National Laboratory (ORNL) have developed a portable detector that spots GPS spoofing in real time, even while a vehicle is moving. It is aimed mainly at trucking and cargo tracking, where faked satellite signals can hide the theft or diversion of a shipment. ORNL announced the device on 29 April 2026, and Help Net Security reported on it on 30 April 2026.

## The problem

GPS spoofing means broadcasting fake satellite signals so that a receiver calculates a wrong position or time. Unlike jamming, which simply blocks the signal and is easy to notice, spoofing can go unseen. Team lead Austin Albright put it this way: "Spoofing is scarier because everything still appears to move as you expect." In trucking, that could let criminals steal or divert cargo, including sensitive goods such as pharmaceuticals, radioactive materials or weapons, while the tracking system shows the truck on its planned route.

"At its core, GPS is a faith-based system," Albright said in ORNL's release.

## How the detector works

The detector works on its own, without a GPS receiver and without knowing in advance which satellite signals should be present. It uses a software defined radio and a new method of applying mathematics directly to the received radio frequencies, with an embedded graphics processor doing the calculations in real time.

According to ORNL, it detects spoofing of location, time and data, whether an attacker fakes all satellite signals or only some, and whether the vehicle is moving or not. It can also tell fake from real signals when both are equally strong, which ORNL says no other known system can do. Albright explained the design goal: "Trucking needs a solution that works without special conditions or dependence on a trusted reference source."

## Tested against industry systems

ORNL says the detector outperformed systems developed by industry at a recent test event run by the US Department of Homeland Security. "Ours is the best in the world," Albright said. The work was funded by the Office of Radiological Security of the National Nuclear Security Administration, under ORNL's Domestic Transportation Security Program.

The team included Sarah Powers, who co-developed the technology, former ORNL researcher Jason Bonior, who came up with the original idea, and Nick Burchfield and Hollis Neel.

## What comes next

The team is adapting the design to make it more affordable. Albright is working with transportation security organisations and helping the IEEE develop an international standard for certifying GPS, navigation and timing equipment. ORNL also plans research to measure how big the spoofing threat to trucking actually is, since the sector currently has no real time indicators for it.

Also reported by: [ORNL](https://www.ornl.gov/news/ornls-breakthrough-detector-protects-trucking-shipments-gps-deception), [The Register](https://www.theregister.com/2026/04/29/boffins_new_gps_interference_alarm/)

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/04/30/ornl-transportation-gps-spoofing-detector/), 30 April 2026
