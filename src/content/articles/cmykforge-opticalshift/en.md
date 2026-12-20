---
title: "CMYKForge 1.0 turns images into full-color FDM prints, OpticalShift adds color that changes with angle"
description: "Grayson Carpenter's CMYKForge layers CMYK and white filament for full-color prints. OpticalShift, still in closed development, adds angle-dependent ridges."
cover: "/images/library/lib-3dp-printer-2/cover.webp"
coverAlt: "Desktop 3D printer in a library makerspace"
coverCredit: "Photo: John Abella / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Delaware_Libraries_Ultimaker_3D_Printer_Build-02.jpg"
tags: [it-news, maker, 3d-printing, fdm]
date: 2026-12-20 07:07
image: /articles/cmykforge-opticalshift/share.jpg
---

Developer Grayson Carpenter has released CMYKForge 1.0, software that converts photos and illustrations into full-color prints on ordinary multi-material FDM printers by stacking thin layers of cyan, magenta, yellow, black and optional white filament. VoxelMatters reported the release on December 19, together with an early look at OpticalShift, an extension in development that makes prints change color depending on the viewing angle. CMYKForge runs on Windows, macOS and Linux.

## How CMYKForge works

FDM printers cannot mix colors inside the nozzle the way an inkjet printer mixes ink. CMYKForge works around that by using translucent filament. Thin layers of each color are stacked so that light passing through them produces the intended shade, which means a wide range of colors without a printer full of tool heads.

The user loads an image and defines each spool by its hex color and its TD, or transmission distance, a value that describes how much light the filament lets through. Spools can be picked from a built-in set or an imported filament library. The software then plans the layering, and no calibration print is needed to start. The color engine is based on a model fitted to photos of printed calibration plates, and for some Protopasta filaments it uses measurements of printed swatches.

An Expected Print preview shows the result before the project is exported as a 3MF file for the slicer. The finished print is meant to be viewed from the side that touched the print bed.

## What is new in 1.0

Version 1.0 leaves beta and adds a real-scale bed model, crop and rotate tools, clipboard paste, saved filament sets and a Flat back option in CMYKW mode. Exported 3MF files now include thumbnails and per-slot filament weights, and fine lines survive better at the highest Ultra/2048 export setting. Printer presets cover many multi-color machines, including the Anycubic Kobra X used in testing, and an Export & Open function writes the file layout expected by five popular slicers. Projects and settings carry over from version 0.6.8.

There are limits. CMYKForge does not support silk or dual-color filaments, or materials with a TD outside 0.05 to 20, and colors do not always come out exactly as on screen. A Personal license costs $35, and existing buyers get 1.0 at no extra cost.

## OpticalShift: color that moves

OpticalShift adds fine ridges to the print surface on top of the CMYK color engine. The ridges control how light reflects, so colors and images shift as the viewer moves. In one test print, a single piece switched between two full-color images when tilted. It was printed in one go on a standard FDM printer, with no lenticular lens sheet.

The software checks front, left, right and internal views to keep the geometry printable and the colors stable from each angle. Carpenter told 3DPrint.com that "Ridge detail is bound by nozzle size, layer height, and material, so results will vary between machines." He describes the result as an optical effect, not a hologram, and says not every shape will work.

## What comes next

OpticalShift remains in closed development. The plan is internal testing, then an invite-only beta with a waitlist, then a public release without a date. VoxelMatters reports the beta is expected within weeks to months. The feature will be part of the Standard tier and included in CMYKForge 2.0, whose pricing has not been announced. Before that, version 1.5 will rework the color engine. Partners named by 3DPrint.com include Protopasta, BIQU and HueForge.

## What it means for you

If you own a multi-material FDM printer, CMYKForge offers a low-cost way to print photos and artwork in color without special hardware. Results depend on your filaments, so expect some testing. OpticalShift is worth watching for signs, gifts and display pieces, but it is not available yet.

Source: [VoxelMatters](https://www.voxelmatters.com/3d-prints-that-change-color-at-different-angles-cmykforge-develops-opticalshift/), [3DPrint.com](https://3dprint.com/336600/opticalshift-to-give-color-shift-effects-to-3d-printed-parts/)
