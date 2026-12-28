---
title: "Unofficial firmware made with ChatGPT adds hidden modes to MSI's MPG 322URX OLED monitor"
description: "The S23 firmware offers three anti-flicker levels and brighter SDR highlights. It was tested on one unit, and there is no verified way back if the install fails."
cover: "/images/library/lib-hw-monitor/cover.webp"
coverAlt: "Gaming monitor showing a test pattern"
coverCredit: "Photo: Lucasbosch / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:EIZO_Foris_FG2421_VGA_computer_monitor_displaying_test_pattern.png"
tags: [it-news, hardware, modding]
date: 2026-12-28 07:19
image: /articles/msi-qd-oled-chatgpt-firmware/share.jpg
---

An owner of the MSI MPG 322URX gaming monitor has built unofficial firmware for it with the help of ChatGPT and OpenAI's Codex. The version, called S23, adds an anti-flicker function and SDR modes with much brighter highlights. Wccftech reported on it on December 27, and the author, known as bufaritza-pixel, has published the project on GitHub.

The 322URX has a 32-inch 4K QD-OLED panel with a refresh rate of 240 Hz and has been on sale since December 2024. S23 is a modified form of MSI's own FW.024.

## Less flicker with variable refresh

OLED monitors can flicker visibly when variable refresh rate (VRR) is on and the frame rate jumps around, mostly in dark scenes. S23 raises the lowest refresh rate the monitor will accept over DisplayPort:

- Off: 48 to 240 Hz
- Level 1: 60 to 240 Hz
- Level 2: 100 to 240 Hz
- Level 3: 120 to 240 Hz

When a game runs below the limit, the graphics card can repeat frames to stay in range. The author therefore points out that a higher level is not always better. The reduction in flicker was judged by eye and not measured with instruments.

## Brighter highlights in SDR

Two new modes, Dynamic and Dynamic High, use panel commands that MSI normally reserves for HDR. The author measured them with the light sensor of a phone. With a white area covering 5% of the screen, the standard mode gave 603 lux and Dynamic High gave 1,833, about three times as much. On a fully white screen there was practically no difference.

These are relative readings from one unit. They do not show brightness in nits, as the author also says.

S23 further adds finer color and gamma settings, more shortcuts for the monitor's joystick and an experimental mode for more even brightness in the corners.

## What the AI did

ChatGPT and Codex helped with reverse engineering, writing the changes and offline testing. According to the author, most of the image processing code was already present in MSI's firmware but not offered to users. The new parts are mainly the menus, DisplayPort profiles, shortcuts and saving of settings. In total, 61 groups of offline tests ran before the first installation on a real monitor.

It is the second such case in a few days. On December 26 we wrote about [a Gigabyte OLED monitor whose owner unlocked a dimming switch](/articles/gigabyte-oled-ai-firmware/) with the help of another AI model.

## The risks

The project page is open about them. "A failed flash can leave your monitor unusable," it says. On the way back, it states: "I haven't verified rollback or USB recovery."

- The firmware was tested on one monitor, over DisplayPort only. HDMI and USB-C are not verified.
- The effect of the experimental modes on wear and burn-in is unknown.
- MSI has not approved it, and it may affect the warranty.
- It is meant only for the MPG 322URX QD-OLED. Similar models such as the 321URX must not be flashed with it.

## What it means for you

If VRR flicker bothers you, try the harmless options first. Cap the frame rate at a stable value, set a narrower VRR range in the graphics driver if it allows that, or turn VRR off in the games where flicker shows. Also check whether MSI has newer official firmware.

Installing S23 makes sense only for people who can accept losing the monitor. For everyone else, the more useful result is the information that the hardware can do more than its menu shows. That is a good reason to ask MSI for an official version of these options.

Sources: [Wccftech](https://wccftech.com/modder-uses-chatgpt-codex-to-unlock-hidden-msi-qd-oled-monitor-features-tripling-sdr-highlight-brightness-reducing-vrr-flicker/), [MPG-322URX-S23 on GitHub](https://github.com/bufaritza-pixel/MPG-322URX-S23)
