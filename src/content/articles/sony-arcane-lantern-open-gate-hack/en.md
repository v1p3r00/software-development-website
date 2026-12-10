---
title: "Unofficial Arcane Lantern hack brings open-gate video to Sony a7 IV, FX3, FX30 and FX6"
description: "The community project uses Sony's USB service mode to apply RAM-only patches that unlock 3:2 full-sensor recording. Pulling the battery restores stock."
cover: "/images/library/lib-creative-cinema-camera/cover.webp"
coverAlt: "Digital cinema camera with a lens"
coverCredit: "Photo: MMuzammils / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Blackmagic_Cinema_Camera_with_lens.JPG"
tags: [it-news, video-production, reverse-engineering]
date: 2026-12-10 07:06
---

A community project called Arcane Lantern now unlocks 3:2 open-gate video recording on several Sony cameras that only record 16:9 from the factory, CineD reported this week. On the a7 IV the hack records the full sensor at 3840 x 2560 and at 5.7K (5760 x 3840), and testers report working open gate on the FX3, FX30 and FX6 cinema cameras as well. The project is unofficial, it is not a Sony product, and its own developer labels every release a test kit.

## How the hack works

Open gate means recording from the whole height of the sensor instead of cropping it to a widescreen 16:9 frame. Filmmakers use it to reframe in post, to deliver both horizontal and vertical versions from one take, or to work with anamorphic lenses. According to CineD, the a7 IV firmware already contains a full-height 3:2 sensor mode, but offers no path from that mode to the video encoder. Arcane Lantern builds that path.

It does so without flashing modified firmware. Each kit switches the camera into Sony's USB service mode, using code from the open-source Sony-PMCA-RE project, and writes temporary settings into the camera's memory. The patches live only in RAM. A cold boot, meaning taking the battery out for about ten seconds, returns the camera to stock. The project's README warns that the camera may also revert if it is switched off for more than a few seconds, so the patch has to be reapplied after a full power cycle.

Setup differs by platform. Windows users install Python and a libusb driver through Zadig. On a Mac a setup script installs what is needed without a driver step. An Android app can apply the patch over USB-C from a phone that supports OTG. Since 29 November all steps run in a single USB session, which means the "Image Transfer (MSC)" confirmation on the camera screen appears less often.

The developer credits earlier work by others: research by Erlla, which showed that a normal USB cable can be used to run code on the a7 IV, and feature research on the same camera by leogenot. The name follows the tradition of Magic Lantern for Canon cameras and Wonder Lantern.

## Status per camera

The a7 IV is the most advanced target. Full-frame open gate at 3840 x 2560 has worked since 18 November 2026, tested at 24p in 10-bit 4:2:2 log with both XAVC S and XAVC HS. The developer confirmed 5.7K open gate two days later. The a7 IV kit requires firmware version 6.02.

For the FX3, FX30 and FX6, CineD reports that testers have open gate working, but it does not give resolutions or detailed results. The same applies to the FX2, a7S III and ZV-E1. Sony Alpha Rumors lists separate test repositories on the project's GitHub page for further bodies, including the a7 III, a7C, a7C II, a1 II and a6700, "with various degrees of progress." In total the project now covers more than a dozen Sony cameras.

The team has a further goal that is not yet achieved. Sony limits continuous autofocus with third-party lenses to 15 frames per second, and the project says it is "actively working to reverse-engineer the lens autofocus algorithms" to lift that limit, according to Sony Alpha Rumors.

## Risks

Both outlets are clear about the downsides. Entering service mode and patching a camera is done at the owner's own risk and can void the warranty. Sony Alpha Rumors adds that the hacks "might brick your camera," that heavy 5.7K recording "might cause overheating that the hardware is not designed to handle," and that future Sony firmware updates could remove the features. CineD advises against using a camera that is needed for paid work, and suggests waiting for more test reports or for official 3:2 recording from Sony.

Sony has not commented publicly on the project in the coverage we reviewed.

## What it means for you

If you shoot on one of these bodies and want open gate, Arcane Lantern is the first way to try it without buying a new camera. The RAM-only design lowers the stakes compared with flashing custom firmware, since a battery pull undoes the change. It still relies on service mode and on test kits, so the sensible approach is to experiment on a spare body, watch heat during long 5.7K takes, and keep your production camera on stock firmware until the project matures.

Source: [CineD](https://www.cined.com/sony-open-gate-hack-arcane-lantern-comes-to-a7-iv-fx3-fx30-and-fx6-32-full-sensor-5-7k-and-ram-only-patches/), [Sony Alpha Rumors](https://www.sonyalpharumors.com/arcane-lantern-aims-to-extend-open-gate-on-all-sony-alpha-and-fx-camera-and-to-remove-the-15fps-limit-on-third-party-lenses/), [Arcane Lantern on GitHub](https://github.com/ArcaneLantern)
