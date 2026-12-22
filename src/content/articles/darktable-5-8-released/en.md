---
title: "darktable 5.8 brings wide gamut and HDR display to Wayland, plus a server for AI assistants"
description: "The open source RAW photo editor can now show HDR and wide gamut color on Linux, adds a film simulation tone mapper and ships an MCP server."
cover: "/images/library/lib-creative-photographer/cover.webp"
coverAlt: "Photographer with a camera on a tripod"
coverCredit: "Photo: ShenandoahNPS / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Photographer_with_Camera_and_Tripod_(51832409816).jpg"
tags: [it-news, creative-tools, open-source, photography]
date: 2026-12-22 07:20
image: /articles/darktable-5-8-released/share.jpg
---

darktable 5.8, a new feature version of the open source RAW photo editor, is out. Its main addition is wide gamut and HDR display on Linux desktops that use Wayland. Phoronix reported the release on December 21. The update also contains a new tone mapper that imitates analog film and a server program through which AI assistants can work with the application.

## HDR and wide gamut on Wayland

Wide gamut screens can show more saturated colors than ordinary sRGB monitors, and HDR adds a larger brightness range. To use them properly, an application has to tell the desktop which color space its picture is in. On Wayland a protocol called color-management-v1 does this, and darktable 5.8 supports it directly.

The work came with an overhaul of the program's whole display pipeline. The developers write in the pull request that "The first native backend is Wayland color-management-v1, which brings wide gamut and HDR negotiation."

They consider another result more important. The preview, more exactly the proofing view, "should always match export now". For photographers that means the picture checked on the screen and the exported file should no longer differ.

You need three things to benefit: a recent Linux desktop, a compositor that supports Wayland color management, and a screen that can display the wider range.

## Workarounds until GTK4

The interface of darktable is still built on GTK3, the older version of the toolkit. The developers do not hide their opinion of it and mention "some dirty workarounds" in the code. They expect the complexity to shrink once the move to GTK4 is finished. The Phoronix report gives no date for that.

## Film look and an MCP server

The new tone mapper simulates analog film. Tone mapping is the step that fits the large brightness range recorded by the camera sensor into what a screen or a print can reproduce, so it has a strong influence on the character of a picture.

The other new part is a separate program called darktable-mcp. MCP, the Model Context Protocol, is an open standard that lets AI models use outside tools and data. With the server, a language model can be connected to darktable workflows. The Phoronix article does not list which operations are available.

The release also improves existing modules and several parts of the user interface. The complete list is in the release notes on GitHub.

## What it means for you

If you edit photos on Linux with a wide gamut or HDR monitor, this version is worth trying. Compare a few exported files with the preview before you move your daily work to it. As with any major update, back up your darktable library and settings first, because an older version may not be able to open them afterward. If you do not use AI tools, you can ignore the MCP server, since it is a separate program.

Source: [Phoronix](https://www.phoronix.com/news/Darktable-5.8-Released)
