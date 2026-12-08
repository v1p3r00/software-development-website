---
title: "OpenShot 3.5 brings a new timeline and keyframe panel"
description: "Developers call it one of the biggest releases in the editor's history."
cover: "/images/library/lib-creative-video-edit/cover.webp"
coverAlt: "Video editing room at a radio station"
coverCredit: "Photo: Joe Mabel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:KEXP_studio_03_-_video_editing_room.jpg"
tags: [it-news, creative-tools, video-production, open-source]
date: 2026-03-21 03:45
---

OpenShot 3.5, a new version of the free and open source video editor, has been released. OMG! Ubuntu reported the release on 21 March 2026. The developers call it one of their "biggest releases ever" in the project's 18 year history. The main changes are a new default timeline, masking for all video effects and claimed speed gains.

## A new timeline

OpenShot 3.5 makes a new timeline built with QtWidgets the default. It had been available in test builds before. The new timeline keeps the same functions as the old one and adds a keyframe panel, which makes it easier to see and edit animation points for clips and effects.

## Effects and audio

All video effects now support masking, with new mask controls, so an effect can be limited to part of the frame. A new Chroma key effect, used to remove green or blue screen backgrounds, offers softer edges.

Audio handling is faster, and new audio transitions make crossfades between clips easier.

## Speed and export

The developers say OpenShot 3.5 is up to 35% faster than older builds, after the previous release was already about 32% faster. OMG! Ubuntu's Joey Sneddon advised readers not to take the figures at face value without testing.

Exports are said to produce smaller files at high quality. GPU rendering is now on by default for animated titles, which OpenShot creates with Blender.

## Experimental AI tools

The release includes experimental integration with ComfyUI, a node based tool for running AI image and video models. OpenShot is clear about the limits. The minimum requirements are an NVIDIA RTX 5070 with 12 GB or better, a Ryzen 9 5900 class processor, 64 GB of RAM and 200 GB of free disk space, and the developers warn that jobs "will stall, fail, and produce unstable results."

## Under the hood

OpenShot is built on its own C++ library, libopenshot, and still uses Qt 5, with a port to Qt 6 in progress. The release also includes bug fixes across all supported operating systems: Linux, Windows and macOS.

## How to install it on Linux

A standalone AppImage is available from the OpenShot website. Users of Ubuntu, Linux Mint and Pop!_OS can use the official PPA:

sudo add-apt-repository ppa:openshot.developers/ppa
sudo apt update && sudo apt install openshot-qt python3-openshot

New versions can take a week or two to reach the PPA.

## Why it matters

On Linux, OpenShot competes with free editors such as Kdenlive and Shotcut. The new timeline and the claimed speed gains are the changes most users will notice first.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/openshot-3-5-released), 21 March 2026
