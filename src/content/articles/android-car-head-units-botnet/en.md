---
title: "Android car head units get botnet malware through built-in updaters"
description: "Kaspersky says infected units become ad fraud tools and proxy nodes."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Network cables plugged into a switch"
coverCredit: "Photo: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-news, security, malware, cars]
date: 2026-08-24 13:15
---

Researchers at Kaspersky have found malware on Android-based car head units that arrives through the units' own built-in software updater. The infected devices are turned into tools for ad fraud and nodes in a proxy botnet. Help Net Security reported the findings on 24 August 2026.

## Which devices

The affected head units run firmware from DoFun, a Chinese company that supplies infotainment software for aftermarket car stereos, the touch-screen units people install in place of a factory radio. Kaspersky did not name specific car brands, and the report gives no count of infected devices.

## How the infection works

The entry point is TWCore, a legitimate system app on the head units that collects analytics and pushes software updates. It gets instructions from a message broker at the domain cardoor[.]cn. A setting called installNotExists lets it install apps that were not on the device originally. Kaspersky says this is the first documented malware for head units with an infection chain built specifically for that device type.

The attack runs in three stages. A small dropper called JarService unpacks the next stage. A loader then reports information about the device and receives a link to the main payload, of which Kaspersky found seven variants. The main payload checks in every 90 minutes, sending the screen resolution, model, Wi-Fi network name and MAC address, and waits for commands. It supports nine commands, including ones to load new code. Only two of them were seen in use, and two of the three code-loading commands were still unfinished.

## Who is behind it

Kaspersky attributes the campaign with high confidence to the MoYu Group, which is linked to BADBOX, a botnet first identified by HUMAN Security in 2023 on cheap Android TV boxes and tablets. Nokia's Deepfield team separately found the same reverse proxy module, called zhima, on TV set-top boxes.

## Why attack a car stereo

"A head unit typically holds nothing of value to an attacker," the Kaspersky researchers noted. Instead, the value is the device's internet connection. Through the proxy module, criminals can route their traffic through thousands of ordinary connections, which hides fraud and attacks behind addresses that look like normal users. "This confirms that the attackers' ultimate goal is building a proxy botnet," Kaspersky wrote.

## What happens now

DoFun closed the gap after Kaspersky reported it privately. Owners of aftermarket Android head units should install firmware updates and be wary of units from unknown brands. Kaspersky's conclusion is that connected car platforms now need protection against malware too, just like phones and computers.

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/08/24/android-malware-car-head-unit-badbox/), 24 August 2026
