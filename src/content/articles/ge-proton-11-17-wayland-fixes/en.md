---
title: "GE-Proton 11-17 brings more Wayland fixes"
description: "The community Proton build improves Windows games on Linux and SteamOS."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, gaming]
date: 2026-12-07 12:45
---

GE-Proton 11-17, the latest version of the popular community build of Proton, is out with a long list of fixes for the Wayland display system. GE-Proton is maintained by Thomas Crider, known as GloriousEggroll, and lets Windows games run on Linux and SteamOS with patches that have not yet reached Valve's official Proton. GamingOnLinux reported the release on 7 December.

## Updated components

The release moves to Valve's latest bleeding-edge Wine tree. It reverts a change from version 11-15, so Windows services run as the user in session 1 again. DXVK, which translates DirectX 9 to 11 into Vulkan, is updated, and WebView2 apps such as Tauri-based game launchers "no longer render black." vkd3d-proton moves to version 3.2, and dxvk-nvapi and vkd3d are also updated. D7VK, which handles very old Direct3D versions, gains fixes for Direct3D 3, 5 and 6 and for display modes.

## Wayland fixes

Most of the work went into the Wine-Wayland driver. Fullscreen games that minimise when they lose focus no longer lose their window after Alt+Tab, a regression from 11-16 seen in Warhammer Survivors on KDE. That game also no longer shows an old frame for half a second when players switch back. Programs that start minimised now get a window and a taskbar entry. Leaving fullscreen now sizes windows correctly on KWin 5.27. Keyboard keys now show Windows names such as "Ctrl" and "Page Up," which fixes hotkey labels in Company of Heroes 3. Warframe no longer minimises every time it is restored under GNOME. Autodesk Fusion no longer shows a black 3D view after moving or resizing its window.

## Game fixes

Several games with video problems work again. Burnout Paradise Remastered no longer shows a black screen after the intro videos, Max: The Curse of Brotherhood no longer crashes when a video starts, and COTTON Reboot! gets past its warning screen. Atomfall's HDR option can be turned on again. A random crash in World of Warcraft, a regression from 11-16, is fixed. A fix for The Medium restores sound after the title screen when the saved profile came from another PC. Ubisoft Connect now closes after a game exits when launched the way Lutris does it.

For AMD users, FSR 4 can now use the INT8 model on RDNA3 graphics cards with the right settings. Fullscreen FSR upscaling at lower resolutions shows a picture again.

GE-Proton can be installed with tools such as ProtonUp-Qt or ProtonPlus and then selected per game in Steam's compatibility settings. Many of its fixes later reach Valve's Proton, so it often works as a testing ground.

See the [GE-Proton 11-17 release notes](https://github.com/GloriousEggroll/proton-ge-custom/releases/tag/GE-Proton11-17).

Source: [GamingOnLinux](https://www.gamingonlinux.com/2026/12/ge-proton-11-17-brings-plenty-more-wayland-fixes/), 7 December 2026
