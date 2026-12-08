---
title: "Firefox 154 is the last monthly release"
description: "From early September Mozilla ships a new version twice a month."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Stickers and pins about Linux and free software on a table"
coverCredit: "Photo: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-news, linux, open-source, web]
date: 2026-08-18 17:15
---

Mozilla released Firefox 154 on 18 August 2026, and it is the last version of the browser to follow the familiar four-week schedule. From early September Firefox moves to a new release every two weeks, so Firefox 155 is due within a couple of weeks instead of a month. OMG! Ubuntu covered the release the same day.

## A faster release rhythm

Mozilla announced the switch to a two-week cycle in July, as gHacks reported at the time. The change brings Firefox closer to the pace of Chrome and Edge and lets new features and fixes reach users sooner, in smaller steps. Each individual release will contain fewer changes.

## What is new in Firefox 154

Several changes concern AI features. A new "Manage AI" quick action in the address bar opens the browser's AI controls directly. In Smart Window, the AI browsing mode available to some users, tab groups can now be created with a cloud language model that groups related tabs and suggests a name. The older smart tab groups use a local model instead.

Full-page translation now also translates content inside iframes and detects the language on every page load. Video seeking is described in the release notes as "significantly faster on all operating systems". One of the linked fixes cuts seeking latency on macOS with hardware decoding from about 260 to about 30 milliseconds.

Other changes:

- Firefox View loses its toolbar icon for new profiles and for profiles that have not used it recently. It can be added back.
- The PDF viewer uses the correct highlight colour for selected text and follows the system's high-contrast settings.
- In fullscreen mode on Windows and Linux, the vertical tab sidebar now hides together with the toolbar.
- Profile backups arrive on macOS and can be restored across Windows, macOS and Linux.
- Sites excluded from cookie clearing on close keep their tracking protection.
- Local Network Access protections now also cover WebSocket connections.
- Startpage becomes a search option in Germany, France, Austria, Switzerland and the Netherlands.
- A hard reload with Ctrl+F5 also clears cached favicons, and the JSON viewer shows a breadcrumb path.

## For web developers

The release adds support for the CSS properties text-box-trim and text-box-edge and the functions sibling-index() and sibling-count(), which make some layouts possible without extra JavaScript. Windows users can also unlock alternative app icons, and Mozilla says custom icons will come "soon" to Linux and macOS.

## What it means for users

For most people the new schedule will be invisible, since Firefox updates itself in the background. Linux distributions that package Firefox and organisations that manage browser rollouts will have to handle updates twice as often. The Extended Support Release remains the option for those who need slower change.

Also reported by [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/154).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/firefox-154-released), 18 August 2026
