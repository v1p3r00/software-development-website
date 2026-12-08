---
title: "Audacity 4.0 beta moves to a Qt interface"
description: "The audio engine stays on the older codebase while the UI leaves wxWidgets."
cover: "/images/library/lib-creative-audio/cover.webp"
coverAlt: "Faders of an audio mixing console"
coverCredit: "Photo: Lchader / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Audio_mixer_close_up.jpg"
tags: [it-news, creative-tools, audio, open-source]
date: 2026-06-18 02:15
---

The first public betas of Audacity 4.0 are out, and the biggest change is one users see straight away: the free audio editor has a new interface built with Qt. OMG! Ubuntu reported on 18 June 2026 on Audacity 4.0.0 beta 2, which is available for Windows, macOS and Linux.

## New face, familiar engine

Audacity's interface has moved from the wxWidgets toolkit to Qt. Underneath, much remains the same. The audio engine, including file input and output, project storage and the built-in effects, is still the older codebase, connected to the new front end through a module called au3wrap. As OMG! Ubuntu put it, this "isn't an all-new Audacity."

That approach lets the team modernise the parts users interact with while keeping the tested core that handles audio.

## New features

The beta adds a number of tools and workflow changes:

- A redesigned envelope tool for volume changes
- Spectral editing of selected frequency regions
- A metadata editor
- Lead-in recording, previously called punch and roll
- Several projects open at once, with clips copied between them
- Customisable workspaces
- Coloured clips
- A project dashboard
- Built-in cloud saving through Audio.com

## Plug-ins and what is missing

Nyquist and VST3 plug-ins work on all platforms, with AudioUnits on macOS and LV2 on Linux. Some features are gone for now: tempo tracks, LADSPA plug-ins and Vamp analysers. It is not yet clear whether they will come back before the stable release.

## Handle with care

Audacity 3 projects open in 4.0, but projects saved in 4.0 will probably not open in 3.x. OMG! Ubuntu recommends backing up projects before trying the beta, and reports several hard crashes during testing, so the beta is not ready for important work.

The beta can be downloaded from audacityteam.org/next or the project's GitHub page. On Linux, only a 64-bit Intel and AMD AppImage is offered so far, with no ARM64 build.

## Audacity 3.7.8

Alongside the beta, the team released Audacity 3.7.8 for everyday use. It fixes multichannel FLAC import and Distortion presets and improves HiDPI display on Linux. No date has been given for the final 4.0 release.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/audacity-4-0-beta), 18 June 2026
