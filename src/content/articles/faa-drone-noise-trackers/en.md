---
title: "Delivery drone noise complaints to the FAA nearly triple as residents build their own trackers"
description: "The FAA logged 449 drone noise complaints in nine months of 2026. A volunteer network of 347 DroneAware receivers has recorded over 63,000 delivery drone detections."
cover: "/images/library/lib-maker-solder-2/cover.webp"
coverAlt: "Home electronics workbench with tools and parts"
coverCredit: "Photo: James Bastow / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Electronics_workbench.jpg"
tags: [it-news, gadgets, drones, remote-id]
date: 2026-12-13 07:23
image: /articles/faa-drone-noise-trackers/share.jpg
---

Noise complaints about drones filed with the US Federal Aviation Administration have nearly tripled as delivery drones spread into suburbs, and some residents are now building their own receivers to log every flight overhead. The FAA received 449 drone noise complaints in the first nine months of 2026, compared with 165 in all of 2025, Tom's Hardware reported on Saturday, citing data first obtained by Ars Technica.

At the same time, a volunteer network called DroneAware has grown to 347 tracking nodes and has logged more than 63,000 delivery drone detections since its launch in May, publishing them on live public maps.

## Where the complaints come from

Postal code data obtained from the FAA points to areas where Amazon has started drone deliveries. According to the report, 199 complaints came from Michigan, 43 from Papillion, Nebraska, and 19 from Louisiana.

One Hazel Park, Michigan resident, Joshua Brent, described Amazon's drones to local broadcaster WDIV as "the equivalent of a flying leaf blower lawn mower 20 ft. over my house, 50 times a day."

## How the trackers work

Since the FAA's Remote ID rule took effect, most drones must broadcast an electronic identification signal with their position, altitude and speed. DroneAware's receivers listen for those broadcasts and match the serial number against public FAA compliance filings to identify the aircraft make and model. The project's website says the data identifies the aircraft but not the pilot, and stresses that it is not a counter-drone system and does not jam or control anything.

Anyone can join with a Raspberry Pi and suitable Wi-Fi and Bluetooth adapters. Tom's Hardware says DroneAware describes a build costing about $160 based on a Raspberry Pi 4. The network does not attribute flights to specific operators, but its detections by aircraft type break down to about 7,195 Amazon drones, 6,748 Wing drones and 3,211 Zipline drones. Examples include Amazon's Prime Air MK30, Wing's Hummingbird and Zipline's P2 Zip.

According to DroneAware founder Daniel Taylor, "delivery drones starting service in their neighborhood is likely driving the motivation" behind people setting up receivers.

Individual projects are appearing too. DroneXL describes a homelab builder known as Dom who put a reflashed USB Bluetooth dongle on a roof near a distribution centre and counted up to 248 drone passes in a single day, on 2 December. That station misses some newer Bluetooth 5 long-range signals and counts tracks rather than deliveries, so its figures are approximate.

## How the operators respond

The delivery companies say they are working on the problem. Amazon says it is trying to spread flights more evenly. Flytrex chief executive Amit Regev says the company plans dynamically generated routes instead of fixed "drone highways" over the same homes. Wing says it is flying higher and improving its propeller design.

## What it means for you

If drone deliveries are coming to your area, the flight data is public. A DroneAware receiver can be built from common hobby parts, and the live maps show what is flying overhead without any special access. Residents affected by noise can file a complaint with the FAA, which now publishes complaint data. For hobbyists, Remote ID makes drones one of the easiest aircraft to track with low-cost hardware, though receivers only capture what drones broadcast and cannot tell who placed a delivery order.

Source: [Tom's Hardware](https://www.tomshardware.com/tech-industry/drones/faa-drone-noise-complaints-triple-as-residents-build-devices-to-track-obnoxious-flying-leaf-blower-delivery-drones-347-droneaware-nodes-log-63-000-detections-posted-to-publicly-available-live-maps), [DroneAware](https://droneaware.io), [DroneXL](https://dronexl.co/2026/12/09/remote-id-rooftop-receiver-248-delivery-drone-passes/)
