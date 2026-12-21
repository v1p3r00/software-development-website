---
title: "Killzone 2 gets an unofficial native PC port with 4K, uncapped frame rates and mouse support"
description: "K2XPC 1.0 translates the PS3 shooter's code to run natively on Windows. Players must supply their own game copy and the 1.28 and 1.29 updates."
cover: "/images/library/lib-gaming-pc/cover.webp"
coverAlt: "Gaming PC setup with monitor, keyboard and speakers"
coverCredit: "Photo: Brian Wong / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming_PC-Setup_-_Astaroth-_The_Completed_System.jpg"
tags: [it-news, gaming, modding, killzone]
date: 2026-12-21 07:37
image: /articles/killzone-2-unofficial-pc-port/share.jpg
---

Killzone 2, Guerrilla Games' 2009 PlayStation 3 shooter, can now run natively on Windows PCs through an unofficial fan project called K2XPC. Version 1.0 of the port is available on GitHub under the account dodoflump, and DSOGaming reported the release on December 20. The port supports resolutions up to 4K, frame rates above the console's original 30 fps target, and full keyboard and mouse controls.

## How K2XPC works

According to the project's README, K2XPC is not an emulator. The PS3 game's main processor code and its SPU programs are translated ahead of time, once, into native x86-64 code on the player's own PC. Graphics run on the project's own Vulkan renderer. DSOGaming writes that the port spreads the PS3's tasks across up to six worker threads, with extra threads for other work.

On first launch, the port builds every shader and pipeline the campaign needs, so there is no shader stutter afterwards. DSOGaming says this step takes about a minute on a fast PC. Effects such as motion blur, depth of field, bloom, lens flares, vignette and film grain are handled on the GPU.

Both the European release (BCES00081) and the US release (BCUS98116) are supported, although the README notes that the US version has seen less testing.

## Features and performance

The settings cover resolutions from 720p to 4K in windowed, borderless or fullscreen mode. Frame rate caps range from 30 to 120 fps, with options to match the monitor's refresh rate or to run uncapped. Anti-aliasing can be left at the original setting, switched off, or set to 2x to 8x MSAA. Field of view and individual post-processing effects can also be adjusted.

DSOGaming cites two test systems. An Intel Core i7-13700KF with an Nvidia RTX 3080 reached 120 fps at 1440p, and an AMD Ryzen 7 5800X3D with a Radeon RX 6700 XT held a constant 60 fps at 4K. The README lists a 245 fps average at 720p on the RTX 3080 system.

Keyboard and mouse support includes raw mouse input and rebindable controls. Xbox, DualShock 4 (including its motion sensors) and DualSense controllers work as well. An optional setting cuts controller input latency from about 70 ms to about 19 ms, according to DSOGaming. The port offers 16 languages, including the original voice tracks in French, Italian, German, Spanish, Polish and Russian. Pressing F9 creates a bug report with a screenshot and a frame recording.

## What players need to supply

K2XPC ships without any game data. The README says the project "contains nothing of the game" and "never decrypts anything." Players need their own Killzone 2 disc copy, provided as the folder that contains PS3_GAME, plus update 1.29 with its EBOOT decrypted and saved as EBOOT.elf, and the data files from update 1.28. The README names third-party tools such as PyKG, PS3 Binary Decrypter and the RPCS3 emulator for decrypting the update files. A launcher checks the files and reports anything missing before building the game.

System requirements are 64-bit Windows 10 or 11, a Vulkan-capable graphics card, a processor with AVX2 support (Intel 4th generation or newer, or AMD Ryzen or newer) and about 300 MB of free space plus the game files.

The README states that Killzone is a trademark of Sony Interactive Entertainment and that K2XPC is a fan project not made or endorsed by Sony or Guerrilla Games. Neither DSOGaming nor the README reports any statement from Sony about the port.

## A busy year for Killzone on PC

K2XPC is one of several fan efforts to bring PlayStation exclusives to PC without emulation. In November, Generation Amiga reported on Project Pyrrhus, a separate static recompilation of Killzone 2 for DirectX 12 that was only partially playable at the time. DSOGaming has also covered unofficial PC ports of the first Killzone and of Killzone Shadow Fall. Until now, PC players who wanted to play Killzone 2 relied on the RPCS3 emulator.

## What it means for you

Owners of a physical Killzone 2 copy and a PS3 setup that can dump discs and updates can now play the campaign on a modern PC at high frame rates with mouse aim. The setup takes some work, because the update files have to be decrypted with separate tools. Anyone who tries it can use the F9 bug report to help the developer fix problems.

Source: [DSOGaming](https://www.dsogaming.com/news/killzone-2-finally-gets-an-optimized-pc-port-with-4k-uncapped-fps-and-keyboard-mouse-support/), [K2XPC on GitHub](https://github.com/dodoflump/K2XPC), [Generation Amiga](https://www.generationamiga.com/?p=36911)
