---
title: "GIMP 3.2 adds Link Layers and SVG export"
description: "The release also brings vector layers and better painting tools."
cover: "/images/library/lib-creative-drawing-tablet/cover.webp"
coverAlt: "Artist drawing on a pen display"
coverCredit: "Photo: David Revoy / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Penciling_on_Wacom_Cintiq_13HD_by_David_Revoy.jpg"
tags: [it-news, creative-tools, open-source, graphics]
date: 2026-03-15 19:15
---

GIMP 3.2, the latest stable version of the free and open source image editor, has been released. OMG! Ubuntu covered the release on 15 March 2026, about a year after GIMP 3.0. The headline features are Link Layers, vector layers, new painting tools and wider file format support, including SVG export.

## Link Layers

Link Layers are non-destructive layers that point to an external file, similar to Smart Objects in Photoshop. When the source file is edited, the layer in GIMP updates automatically. The catch is that the linked file must stay where it is, because moving or deleting it breaks the link.

## Vector layers

GIMP 3.2 adds vector layers, created from the Path tool. Their stroke and fill can be adjusted after they are made, and a "Revert Rasterise" option turns a rasterised layer back into a vector one. This gives GIMP users a way to keep simple shapes and outlines editable instead of turning them into pixels straight away.

## Painting and text

For digital painters, the release adds 20 new MyPaint brush presets, automatic canvas zoom and rotation for more dynamic painting, and a new "Overwrite" paint mode.

The text tool gets repositionable text boxes, familiar formatting shortcuts such as Ctrl+B for bold and more control over text outlines.

## File formats and filters

- PSD import supports more layer styles, including drop shadows, as well as Photoshop .pat pattern files
- new export formats include JPEG 2000, SVG, PDF with vector content and PSB, Photoshop's large document format
- a new browser for GEGL filters and a new Vibrance filter

GIMP 3.2 is also the last version that supports 32-bit Windows.

## How to install it on Linux

GIMP 3.2 is available from gimp.org for all major operating systems. On Ubuntu, OMG! Ubuntu recommends the snap package, because the DEB in Ubuntu's own repository is an older release. Official AppImage and Flatpak builds are also available, along with unofficial PPAs that are maintained to varying degrees.

## Why it matters

GIMP 3.0 in 2025 ended a long wait for a major update and moved the editor to GTK3. Version 3.2 shows a faster pace of releases. Link Layers, vector layers and better PSD handling close some long standing gaps with Photoshop, which matters for people who want to switch to free software but need to exchange files with Adobe users.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/gimp-3-2-release-new-features), 15 March 2026
