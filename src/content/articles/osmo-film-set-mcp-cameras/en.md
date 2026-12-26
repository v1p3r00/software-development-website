---
title: "Free tool lets AI assistants check and control ARRI, RED and Sony cameras on set"
description: "Osmo Film Set MCP is open source and starts in read-only mode. It has been tested on only three cameras, and its first version is meant for people who experiment."
cover: "/images/library/lib-creative-cinema-camera/cover.webp"
coverAlt: "Digital cinema camera with a lens"
coverCredit: "Photo: MMuzammils / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Blackmagic_Cinema_Camera_with_lens.JPG"
tags: [it-news, video-production, ai]
date: 2026-12-26 07:18
image: /articles/osmo-film-set-mcp-cameras/share.jpg
---

Osmo, a video studio in San Francisco, has released a free tool that connects AI assistants to professional film cameras. Osmo Film Set MCP can read the status of ARRI, RED and Sony cameras over a network and, with permission, change settings or start recording. CineD wrote about it on December 25. The studio has nothing to do with the Osmo cameras made by DJI.

## What it can do

The tool uses the Model Context Protocol, or MCP, a standard way for AI assistants to operate other software. It runs on a computer on the same network as the cameras, and works with Claude Code, Claude Desktop and Cursor among others.

The assistant can read image settings, timecode, power, temperature, lens data and the state of the memory cards. A check before the shoot points out settings that differ between cameras. That is useful when several cameras film the same scene and one of them is set to a different white balance or shutter angle.

If a person enables write access, the assistant can also change the frame rate, shutter angle, exposure index, white balance, tint and ND filter. It can start and stop all cameras at once, number scenes and takes, and keep a log that can be exported as a camera report.

## Only three cameras have been tested

- **ARRI AMIRA:** settings, recording and the take log worked over Wi-Fi. The camera needs ARRI's Wi-Fi Remote licence. The ALEXA Mini should work the same way, but nobody has tested it.
- **RED KOMODO 6K:** tested with firmware 1.7.5. The KOMODO-X and V-RAPTOR are expected to work, without confirmation so far.
- **Sony FX3:** exposure index, shutter angle, recording and card status work. Frame rate and timecode are missing.

Lighting control is already in the code, but it has never been tried with a real light. Support for Blackmagic and Canon cameras is only planned. With ARRI cameras the assistant does not see the picture, only the data.

## Safety limits

The tool starts in read-only mode, and the AI cannot switch on write access by itself. Settings are locked during recording. After each change, the tool reads the value back from the camera before the assistant may report success. Formatting cards, deleting clips and changing firmware or network settings are blocked in every mode.

Problems can still occur. During a stress test with about eight changes per second, the AMIRA dropped out of standby, refused to record and recovered only after it was switched off and on again. The exact cause is unknown. The software now waits at least 0.3 seconds between changes.

The documentation is blunt about liability: "Nobody here is responsible for a missed take."

## The network is a weak point

CineD also describes a risk that exists without any AI. According to the documentation, the AMIRA's web control has no login and shows the password of the Wi-Fi network it is connected to in plain text. The KOMODO's control connection does not ask for a password either. Anyone on the same network can therefore change the settings. The Sony FX3 asks for a username and password by default.

CineD recommends a separate, closed network for the cameras and switching Wi-Fi off when it is not needed.

## Availability

The code is on GitHub under the MIT licence, and the version is 0.1.0. ARRI, RED and Sony are not connected to the project. All 14 visible code updates date from December 20 and list the Claude AI model as a co-author.

## What it means for you

If you work with several cameras, the most useful part for now is the read-only check. It can find a wrong setting before the first take, and it cannot spoil anything on the camera. Try it on a test day, not on a paid shoot, and leave starting the recording to a person.

Even if you do not want AI on set, check your camera network. Use a separate router with a strong password for the cameras, and do not let the guests, the client or the rest of the crew connect to it.

Sources: [CineD](https://www.cined.com/osmo-film-set-mcp-ai-agents-control-arri-red-sony-cameras/), [GitHub](https://github.com/osmo-media/osmo-film-set-mcp)
