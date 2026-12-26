---
title: "KDE developer proposes Tokamak, a complete new visual style for the Plasma desktop"
description: "Tokamak covers windows, icons and animations, and a test ISO is available. It is a personal proposal that has not been submitted to the KDE project."
cover: "/images/library/lib-creative-drawing-tablet/cover.webp"
coverAlt: "Artist drawing on a pen display"
coverCredit: "Photo: David Revoy / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Penciling_on_Wacom_Cintiq_13HD_by_David_Revoy.jpg"
tags: [it-news, linux, kde]
date: 2026-12-26 07:10
image: /articles/kde-tokamak-visual-style/share.jpg
---

KDE developer and designer Niccolò Venerandi has published a proposal for a new look for the Plasma desktop and KDE applications. The style is called Tokamak, and it covers surfaces, icons and animations. Anyone can try it with a test ISO image. Phoronix reported on it on December 24.

Venerandi stresses that this is a personal proposal and not a decision or plan of the KDE project. Nothing has been submitted to KDE so far.

## Four materials

The design is built from four kinds of surface, each with its own job:

- **Pastel** is opaque and lightly tinted with the accent color of the wallpaper. It is used for things that stay on screen, such as content backgrounds and sidebars.
- **Frost** is slightly translucent and blurred. Menus, notifications, tooltips, dialogs, the panel and header bars use it.
- **Glaze** is for things you click, such as buttons, tabs and list items. It is lit from the position of the pointer and reacts as the pointer comes closer.
- **Veil** blurs and desaturates what lies beneath the active window, menus or the KRunner search.

## Movement and icons

Animations follow fixed rules. Moving and resizing elements never overshoot their target, so nothing bounces. Changes of color and transparency are simple fades. Windows and menus open from the place they belong to.

The single-color icons are based on Nuno Pinheiro's Oxygen symbolic icons. The colored ones build on place icons by Ken Vermette and on the application icons of Breeze. Folders take on the accent color of the wallpaper.

The design page shows mockups of 47 application windows and 29 Plasma screens, in light and dark versions.

## It already runs, in separate branches

Tokamak is mostly made of CSS, SVG icons, color schemes and an icon theme. It uses Union, KDE's CSS-driven style engine. Union previously allowed only one shadow and one flat color per element, so support for multiple shadows, gradients, transitions and lighting that follows the pointer had to be added.

There are changes in the KWin window manager and in Qt as well. Dolphin, Konsole and Kate were adapted so that they take their spacing and colors from the style.

According to the post, all of this works today in the author's own branches of the KDE projects, but not every application matches its mockup yet.

## What comes next

Venerandi has not decided whether to submit the work to KDE and wants to see the reaction of the community first. The post asks readers to say whether they like the design. Phoronix writes that it will be interesting to see whether the style is accepted in 2027 or keeps evolving.

## What it means for you

Nothing changes on your computer for now. If you use Plasma, an update will not switch you to Tokamak, and there is no promised date for it.

If you are curious, the test image is a KDE Linux system with the style already set up. Run it in a virtual machine or on a spare computer, not on the one you work on, because this is experimental code. Then send your opinion, since the author says the response will influence what happens to the project.

Sources: [The Libre News](https://thelibre.news/a-proposal-for-a-new-kde-styling-system/), [Phoronix](https://www.phoronix.com/news/KDE-Tokamak-Design-Style)
