---
title: "Nikon patent describes a four-layer image sensor that reads focus areas at 150 fps"
description: "Only the focus regions are read five times faster than the 30 fps live view, and a computing layer in the sensor predicts exposure for the next frame."
cover: "/images/library/lib-creative-photographer-2/cover.webp"
coverAlt: "Photographer holding a camera"
coverCredit: "Photo: CCØ BAY / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Photographer-camera.jpg"
tags: [it-news, creative-tools, hardware, photography]
date: 2026-12-22 07:03
image: /articles/nikon-four-layer-stacked-sensor-patent/share.jpg
---

Nikon has been granted a US patent for an image sensor built from four stacked layers, one of which does calculations inside the sensor itself. CineD reported on the document on December 21. In the described example the camera reads the whole picture at 30 frames per second for live view, while the areas used for focusing are read at 150 frames per second. It is a patent, not a product announcement, and no camera model is named.

## Four layers with separate jobs

The patent is US 12,826,413 B2, assigned to Nikon Corporation, with Haruka Ota as inventor. It goes back to a Japanese application filed on May 24, 2021. The main example divides the work like this:

- The first layer holds the light-sensitive pixels.
- The second converts the signal to digital form and controls when each pixel is read.
- The third contains memory and a calculation unit.
- The fourth sends the data to the camera's image processor.

Nikon already uses stacked sensors in the Z9 and Z8, mainly for fast readout. The dedicated calculation layer is the new element. The main claim of the patent covers three layers, and the four-layer version is one described embodiment.

## Fast only where it counts

Reading a full sensor at high speed produces a lot of data. Nikon's approach reads only selected regions five times as often. The drawback is light, because each of those short frames gets a fifth of the exposure and would look darker in the live view. The patent solves this by adding the five partial frames together before they are placed in the picture.

Exposure time and gain can be set per pixel, so the focus regions can use different settings from the rest of the frame.

## Exposure and focus checks in the sensor

The calculation unit measures the brightness of the focus region five times per live view frame, follows the trend and estimates how bright the next frame will be. The sensor can then adjust before that frame is captured. The same prediction is used when the shutter button is pressed.

The unit also checks whether the autofocus data can be trusted. If the contrast is too low or the signals do not match, the lens is not moved. This could reduce the moments when a lens hunts back and forth, although the patent contains no test results from a finished camera.

According to the patent, less data has to leave the chip, which saves processing time and power.

## What it means for you

If you photograph or film fast action, this shows where Nikon is looking for improvement: autofocus and exposure that react between two visible frames. It is no reason to delay a purchase, since companies patent many ideas that never reach a product and Nikon has given no date or model.

Source: [CineD](https://www.cined.com/nikon-patent-four-layer-stacked-sensor-150fps-focus-regions/)
