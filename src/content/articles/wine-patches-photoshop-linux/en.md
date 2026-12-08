---
title: "Wine patches let newer Photoshop versions install on Linux"
description: "The fixes repair the Creative Cloud installer."
cover: "/images/library/lib-creative-drawing-tablet/cover.webp"
coverAlt: "Artist drawing on a pen display"
coverCredit: "Photo: David Revoy / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Penciling_on_Wacom_Cintiq_13HD_by_David_Revoy.jpg"
tags: [it-news, creative-tools, graphics, wine]
date: 2026-01-18 22:15
---

A set of Wine patches gets Adobe's Creative Cloud installer working on Linux, and with it Photoshop. OMG! Ubuntu reported on 18 January 2026 that a developer known as PhialsBasement has used the patches to install Photoshop 2021 and Photoshop 2025 through Wine, the compatibility layer that runs Windows software on Linux.

## Why the installer failed

Adobe's applications have run under Wine with varying success for years, but the installer was the obstacle. According to OMG! Ubuntu, it has not worked since Adobe changed it in 2018. The installer relies on an embedded Internet Explorer component that Wine does not fully support.

Neowin, citing the developer's notes, described two main problems. Wine handled certain JavaScript events and IDs differently from what the installer expected, which broke its communication with the system. The patches make Wine behave the way Internet Explorer 9 did. The second problem was XML: Adobe's installer produces loosely formed XML that Windows accepts, while libxml2, the library Wine uses on Linux, is strict. The patch wraps specific Adobe data in CDATA sections so libxml2 accepts it.

## How well it works

The developer describes Photoshop 2021 as running "buttery smooth", although drag and drop does not quite work yet, possibly because of Wayland. Photoshop 2025 also installs, but other testers report it is less trouble-free.

## Not in Wine yet

The patches are not part of Wine. They were first submitted as a pull request to Valve's Wine fork on GitHub, which feeds Proton, and commenters suggested sending them to the main WineHQ project so all Wine users benefit. For now, anyone who wants to try them has to build Wine from source with the patches applied.

The developer published the work in the wine-photoshop-installers repository on GitHub.
Also reported by: https://www.neowin.net/news/linux-closes-the-professional-gap-as-adobe-creative-cloud-installer-finally-runs-on-wine/

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/01/adobe-creative-cloud-linux-wine-patches), 18 January 2026
