---
title: "RuneScape gets an official Linux launcher in beta"
description: "Jagex has released a Linux Launcher Beta for RuneScape, months after Old School RuneScape got one. Known bugs include NVIDIA on Wayland."
cover: "/images/library/lib-gaming-setup/cover.webp"
coverAlt: "Two monitors, keyboard and mouse on a desk in a gaming room"
coverCredit: "Photo: Shixart1985 / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Dual_monitor_setup_in_a_gaming_room_with_keyboard_and_mouse_in_focus.jpg"
tags: [it-news, gaming, linux]
date: 2026-12-17 07:09
image: /articles/runescape-linux-beta/share.jpg
---

Jagex has released an official Linux launcher for RuneScape, its long-running online role-playing game. The British studio announced the Linux Launcher Beta on Tuesday, 15 December, after a quiet soft launch the day before. Linux players can now download a native launcher, log in with a Jagex Account and start the game without going through Wine or Proton.

The move follows the Linux beta of the Jagex Launcher for Old School RuneScape, which arrived in July 2026. Until now, players of the main RuneScape game on Linux had to rely on community tools or run the Windows version through compatibility layers.

## What Jagex released

According to the [official announcement](https://rs.runescape.com/news/19772-the-runescape-linux-launcher-beta-is-here), the process is simple: download the launcher, log in with a Jagex Account, select RuneScape and click Play. The download is on the RuneScape website under a dedicated Linux button. GamingOnLinux reports that it comes as an AppImage, a self-contained package format that should run on most distributions.

Jagex is careful to set expectations. The company says the launcher "is tested mainly on up-to-date Ubuntu installations." Other distributions "will likely work too," but the studio cannot promise the same experience. A support article explains how to install missing libraries on some systems.

The studio calls the release a milestone. "This launch is a milestone on a long road to better support platforms like Linux, and we are treating it as a beta," Jagex writes.

## Known problems

The announcement lists the most common issues reported so far:

- On systems with NVIDIA graphics running Wayland, the client does not detect the GPU and falls back to software rendering. The result is a very low frame rate. Jagex offers a workaround: copy the launcher's .desktop file, rename it and add environment variables that force the Zink driver to the Exec line. Players should fully quit the launcher first and leave the original shortcut alone, because the launcher rewrites it.
- Manual graphics settings can be lost when the client is closed and reopened.
- The client can freeze when it is closed with the window's close button.

GamingOnLinux tested the launcher on Fedora KDE. The game logged in and loaded, but the audio had noticeable distortion and glitches.

Vulkan support is not part of this release. Jagex launched a Vulkan beta on Windows earlier in 2026 and wants it more polished there before bringing it to Linux.

## Next steps

The team is away over the holidays and returns in early January. Jagex says it will only ship fixes in the new year, when it can do so safely. Its 2027 work will focus on triaging and fixing the problems Linux players report, starting with the NVIDIA and Wayland issue.

Players can report bugs through a form linked from the RuneScape Discord, in the dedicated Linux channel on Discord or in the Reddit announcement thread. Jagex asks players to include their distribution, its version and any error message.

RuneScape is also on Steam, where it is free to play and holds a "Very Positive" rating. On Steam Deck it is listed as Playable, running the Windows build through Proton. The new launcher is a separate route for desktop Linux users who want a native client.

## What it means for you

If you play RuneScape on a Linux desktop, you can now use an official launcher instead of community workarounds. Expect beta-level rough edges: NVIDIA owners on Wayland should apply the Zink workaround, and anyone hitting audio or freezing bugs should report them with full system details. Ubuntu users are most likely to have a smooth start.

Source: [GamingOnLinux](https://www.gamingonlinux.com/2026/12/runescape-for-linux-gets-an-official-beta/), [Jagex](https://rs.runescape.com/news/19772-the-runescape-linux-launcher-beta-is-here)
