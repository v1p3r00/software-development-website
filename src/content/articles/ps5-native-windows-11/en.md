---
title: "PSWloader installs Windows 11 directly on a jailbroken PS5, with working graphics drivers"
description: "Version 1.4 of the free tool adds the PS5 Pro's full 60-unit GPU and easier DualSense pairing. It needs a jailbroken console, and most anti-cheat games refuse to run."
cover: "/images/library/lib-gaming-controller/cover.webp"
coverAlt: "Black wireless game controller"
coverCredit: "Photo: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Xbox-360-Controller-Black.jpg"
tags: [it-news, hardware, playstation, windows]
date: 2026-12-27 07:37
image: /articles/ps5-native-windows-11/share.jpg
---

A free tool called PSWloader can install Windows 11 directly on a PlayStation 5, without emulation. It works only on consoles that have already been jailbroken, meaning that Sony's software restrictions have been removed. Version 1.4 came out on December 23 and adds full support for the PS5 Pro's graphics chip, Notebookcheck reports.

The tool was made by a developer who uses the name mr-Native and is published on GitHub.

## How a console becomes a PC

PSWloader loads its own UEFI firmware, the basic software that starts a computer. This then hands over to the normal Windows boot program. Windows is installed from a regular ISO file, and the security features Secure Boot and TPM 2.0 can stay on.

Most of the hardware works, according to Notebookcheck:

- all 8 processor cores with 16 threads
- graphics acceleration with DirectX 12 Ultimate, DirectX 11, Vulkan and OpenGL 4.6
- HDMI audio, Ethernet, Wi-Fi, Bluetooth and USB
- the DualSense controller, also wirelessly

The graphics part relies on a custom set of drivers. Version 1.4 supports all 60 compute units of the PS5 Pro's GPU, keeps the controller pairing in sync automatically and improves display output.

## What you need

The supported system versions are 10.00 to 13.60 on the PS5 and 11.00 to 13.60 on the PS5 Pro. You also need a USB drive of at least 16 GB and an SSD for Windows. The internal M.2 slot cannot hold Windows and PS5 games at the same time.

The edition of Windows matters too. Windows 11 Pro, Enterprise or Education is required, because the Home edition cannot load the custom-signed drivers.

## Many online games will not start

Games protected by Easy Anti-Cheat, BattlEye or Vanguard mostly reject these drivers. The developer hopes to work on this next, but there is no guarantee that it will succeed. Notebookcheck sees the tool as a better fit for single-player games.

There is also a legal and practical side. Jailbreaking breaks Sony's terms of service and can void the warranty.

## What it means for you

If you use your PS5 for games and streaming, leave it alone. A jailbreak is a risk for a device that works well, and a normal PC gives you Windows with official drivers and support.

The project is more interesting for people who already have a jailbroken console and know how to recover it if something goes wrong. Even they should use a separate SSD and expect problems, because the drivers are made by hobbyists and not by AMD, Sony or Microsoft.

Do not buy a used PS5 just for this without checking its system version. A console with newer software than the supported range will not work with the tool. Add the price of the SSD and a Windows Pro license before you compare the cost with a small PC.

Source: [Notebookcheck](https://www.notebookcheck.net/PS5-turned-into-Windows-PC-with-AMD-GPU-game-drivers-and-DualSense-support.1488010.0.html)
