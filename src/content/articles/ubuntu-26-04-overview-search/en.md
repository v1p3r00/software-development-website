---
title: "Ubuntu 26.04 adds Snap and web search to the Overview"
description: "Two GNOME Shell extensions ship enabled by default."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, distros, gnome]
date: 2026-03-06 19:45
---

Ubuntu 26.04 LTS adds two new search features to the GNOME Overview: searching the web and finding apps in the Snap Store directly from the desktop. OMG! Ubuntu reported the change on 6 March 2026. Both come as GNOME Shell extensions that are installed and enabled by default in the 26.04 daily builds.

## Web Search Provider

The first extension, Web Search Provider, lets users start a Google search from the Overview. When the user clicks the result, the default browser, Firefox unless changed, opens a new tab with a Google search for the typed text. The search link includes Ubuntu's referral parameters, the codes that tell Google the search came from Ubuntu.

The feature is not new to GNOME as a whole. GNOME Web, the GNOME project's own browser, already offers a similar search provider.

## Snap Search Provider

The second extension, Snap Search Provider, matches what the user types against apps in the Snap Store that are not yet installed. Results appear as a list with icons and short descriptions, and clicking one opens App Center at that app's page. The extension works through snapd, the background service that manages snaps.

Suggesting apps in the Overview is not new either. GNOME Software, and Ubuntu's earlier Software Center fork of it, already showed app suggestions there.

## Early rough edges

OMG! Ubuntu found several rough spots in the daily builds. Matching was loose: a search for "VLC" returned many loosely related results but not VLC itself. The source code contains a web fallback that is commented out with the note "let's not do it for now." The Snap extension also does not search when the computer is on a metered connection. The site said neither extension should be considered finished.

## Privacy

The changes bring back memories of the Shopping Lens in Ubuntu's old Unity desktop, which in 2012 sent users' local searches to a Canonical server and drew strong criticism. OMG! Ubuntu says the new approach is different. Snap searches go through the local snapd service rather than straight to a remote server, and the web search only contacts the web after the user clicks the result.

## How to turn them off

Users who do not want the features can disable both extensions in their extensions list. "You can disable both of these extensions if you'd rather not use 'em," OMG! Ubuntu wrote.

## Why it matters

Ubuntu presents the extensions as conveniences. Snap search saves a trip to App Center, and web search gives a quick shortcut to Google. Because 26.04 is an LTS release that many people will use for years, how well the features work and how they handle privacy will matter more than in a short term release.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/ubuntu-2604-gnome-search-extensions), 6 March 2026
