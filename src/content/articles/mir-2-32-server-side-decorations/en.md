---
title: "Mir 2.32 lets shells customise server-side window decorations"
description: "Canonical's library for building Wayland shells came out on Thursday."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, desktop]
date: 2026-12-04 17:45
---

Canonical released version 2.32.0 of Mir, its library for building Wayland compositors, on 3 December 2026. The headline change lets shells restyle the window decorations that Mir draws on the server side, without rebuilding them. The release also adds a software rendering path that does not depend on OpenGL.

## Restyling decorations in place

Mir can draw title bars and borders itself, so applications do not have to. Until now, changing how those decorations looked meant recreating their surfaces. Mir 2.32 adds a `Decoration::restyle()` call that lets a compositor change colours and layout of existing decorations in place. According to Linux Compatible, this avoids border flashes on unfocused windows. Alan Griffiths wrote the change.

Title bar buttons can now take their colours from the title bar itself when the separate setting is removed. Long window titles are shortened in the middle with an ellipsis, instead of running under the window control buttons. Rounded corners are limited to half the border width and now only apply to restored windows.

## A rendering path without OpenGL

The second large addition is a rendering provider that uses hardware blitting instead of OpenGL. If Mir cannot create the blitter, it falls back to normal GL compositing rather than failing at startup. Linux Compatible describes the provider as a step toward depending less on any single rendering backend.

For the miroil library, which other projects use to build shells on Mir, keyboard events can now be passed through `dispatch_input_event()`. A new `BasicTextInputHub` lets compositors talk to input methods directly.

## Smaller fixes

Popups now stay inside the application area, and the sample terminal is now ptyxis. Nested Wayland sessions retry interrupted system calls. A keyboard LED bug and an error reporting bug were also fixed.

The release contains 210 commits from 20 contributors since version 2.31.0, which came out on 4 November. Canonical lists no incompatible changes and nothing deprecated. Linux Compatible points out that no ABI summary was published this time, so packagers should check library version bumps against the source.

Mir is used in Ubuntu Frame and other kiosk and embedded setups, and several desktop shells are built on it. Mir 2.30, released in September, made Rust a required build dependency.

Also reported by [Linux Compatible](https://www.linuxcompatible.org/story/mir-2320-releases-software-blitter-rendering-and-customizable-window-decorations/).

Source: [Phoronix](https://www.phoronix.com/news/Mir-2.32-Released), 4 December 2026
