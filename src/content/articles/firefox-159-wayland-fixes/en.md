---
title: "Firefox 159 brings Wayland fixes and a Passwords sidebar"
description: "The password tool now shows in the sidebar by default."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Volunteer repairing a computer at a Linux Day event"
coverCredit: "Photo: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-news, linux, open-source, web]
date: 2026-10-27 03:45
---

Mozilla released Firefox 159 on 27 October 2026. The update moves the Passwords tool into the sidebar by default, adds a keyboard shortcut for searching open tabs and fixes several Linux bugs, including two tab problems under Wayland. OMG! Ubuntu covered the release the same day.

## Passwords in the sidebar

Firefox 145 first offered the saved Passwords manager as an optional sidebar tool. In Firefox 159 it appears in the sidebar by default, so users can look up or copy a login without opening a separate settings page.

## A new shortcut, and a moved one

Ctrl+Shift+A on Windows and Linux now opens tab search. It focuses the address bar and searches open tabs on the current device and on synced devices. The feature existed before through the "List all tabs" button. Because of this, the Add-ons and Themes page moved from Ctrl+Shift+A to Ctrl+Shift+F, which may confuse users used to the old shortcut.

## Linux and Wayland fixes

The release fixes several problems that Linux users reported:

- under Wayland, simply clicking a tab could detach it into a separate window
- under Wayland, dragging a tab upward did not detach it as expected
- on Linux systems with AMD graphics, sites that show Mapbox GL JS maps, such as ChatGPT, used too much memory
- patches improve video decoding through Vulkan in the bundled ffvpx library

## Other changes

Firefox 159 adds support for CSS scroll-driven animations, which let web developers tie animations to scrolling without JavaScript. Bookmarks now import correctly from signed-in Google Chrome profiles. The file upload dialog no longer opens in the last folder a file was saved to. Interface animations now turn off when the operating system's reduce motion setting is on. Some sites, including Slack, failed to load over HTTP/2, and that is fixed too. The release also contains security fixes, listed in Mozilla's [advisory MFSA 2026-117](https://www.mozilla.org/en-GB/security/advisories/mfsa2026-117/).

In the AI features, the sidebar's Summarise option now sends only the page address to the chosen AI provider, not the page text. Testers of the Smart Window feature get a `/watch` command that monitors a page for changes such as a price drop.

## How to get it

Existing users get the update automatically on Windows, macOS and Linux. On Ubuntu, Firefox arrives as an automatic background update from the Snap Store. Firefox 160 is due on 10 November 2026.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/firefox-159-released), 27 October 2026
