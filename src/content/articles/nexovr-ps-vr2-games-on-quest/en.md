---
title: "NexoVR streams PS VR2 games from a jailbroken PS5 to Meta Quest headsets"
description: "The free, unofficial beta was tested on a Quest 2 with five PS VR2 games. It needs a modified PS5, can crash the console and may break PSN rules."
cover: "/images/library/lib-gaming-controller/cover.webp"
coverAlt: "Black wireless game controller"
coverCredit: "Photo: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Xbox-360-Controller-Black.jpg"
tags: [it-news, modding, gaming, vr]
date: 2026-12-29 07:20
image: /articles/nexovr-ps-vr2-games-on-quest/share.jpg
---

A developer known as LPZ has released NexoVR, a free program that plays PS VR2 games on a Meta Quest headset. The games run on a PlayStation 5 and are streamed to the headset, so neither Sony's own headset nor a PC is needed. The first beta appeared on December 27, Notebookcheck reports.

There is a major condition. The PS5 must already be modified so that it runs software Sony has not approved, which is known as a jailbreak. NexoVR does not do this for you. It has no connection to Sony or Meta.

## How it works

One part of NexoVR runs on the console and the other is an app on the Quest. The console part changes games in memory while they run, and the picture travels to the headset over 5 GHz or 6 GHz Wi-Fi or a USB cable. The PS VR2 games have to be installed on the PS5.

The headset must be in developer mode, because the app is not installed through Meta's store in the usual way.

## What has been tested

LPZ tested a Quest 2 together with a PS5 on firmware 13.60. These PS VR2 titles are listed as working:

- Horizon Call of the Mountain
- No Man's Sky
- Beat Saber
- Synapse
- Paint the Town Red VR

The Quest Pro, Quest 3 and Quest 3S are marked as experimental, as are other console firmware versions. The project page also offers a separate app for the first Quest, with a warning that it may stutter.

Support for games made for the older PlayStation VR is at an early stage. Ninja Legends ran at about 60 frames per second, while The Playroom VR closed on launch. The project page says the picture in these games is softer for now and that "not every game works."

## The risks

The project page is direct about the state of the software: "It can crash the game or the console." It advises saving your progress first and waiting a minute after closing a game before starting NexoVR.

Notebookcheck adds that running such software may violate the PlayStation Network terms of service. Modifying a console can also cost you the warranty, and a mistake may leave it unusable. A PS5 that you depend on for online play is a poor candidate for such experiments.

NexoVR includes no game files or Sony libraries, so you need your own games.

## Open code, built on earlier work

The source code is published under the GPL-3.0 license, which lets others study and change it. NexoVR builds on earlier community projects, including Ghost VR.

The project moves fast. Version 1.0.1 was already on its page when we checked, and users of 1.0.0 have to install it by hand. There are no independent measurements of picture quality or delay in our sources. In VR, delay matters more than on a television, because a late picture can cause nausea.

Other developers are extending modified PS5 consoles too. One recent example is [an unofficial program that plays PS3 discs](/articles/ps5-jailbreak-ps3-discs/).

Sources: [Notebookcheck](https://www.notebookcheck.net/NexoVR-lets-Meta-Quest-headsets-play-native-PS-VR2-games-from-a-jailbroken-PS5-no-PS-VR2-or-PC-needed.1489369.0.html), [NexoVR on GitHub](https://github.com/Lilpez/NexoVR)
