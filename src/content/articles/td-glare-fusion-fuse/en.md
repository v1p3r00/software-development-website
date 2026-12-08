---
title: "td_Glare adds physical starburst glare to Blackmagic Fusion"
description: "The GPU Fuse builds diffraction stars from aperture shape and samples 16 wavelengths from 400 to 700 nm."
cover: "/images/library/lib-creative-video-edit/cover.webp"
coverAlt: "Video editing room at a radio station"
coverCredit: "Photo: Joe Mabel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:KEXP_studio_03_-_video_editing_room.jpg"
tags: [it-news, creative-tools, video-production, vfx]
date: 2026-12-05 00:45
---

td_Glare is a new GPU Fuse for Blackmagic Design's Fusion compositing software that creates diffraction glare and starbursts from the shape of a virtual lens aperture. It was made by the developer known as tida. Manuel Kotulla presented it in Digital Production's "Fridays for Fusion" column on 4 December 2026, describing it as a Fuse that "turns aperture geometry into GPU-calculated diffraction stars for Fusion."

## Physics instead of painted flares

Real lenses produce starbursts around bright lights because light diffracts at the edges of the aperture blades. The number of rays depends on the number of blades. As Kotulla put it: "Three aperture blades give you six rays. Four give you four." td_Glare simulates that process instead of drawing rays by hand.

Users set the blade count, with zero giving a circular aperture, plus blade rotation, roundness and aperture size. Dust and scratches can be added to the aperture for a more realistic, messier pattern. The glare is calculated across 16 wavelengths of visible light, from 400 to 700 nanometres, and combined with standard colour matching functions, so the starbursts show the slight colour fringing seen in real lenses. A dispersion control strengthens or weakens that effect.

## Controls and outputs

A threshold picks out which highlights produce glare, and gain and intensity controls set its strength. The default gain is high, and Kotulla recommends much lower values for HDR or scene-linear footage. A core suppression setting keeps the centre of bright sources from blowing out. An optional anamorphic streak, off by default, adds the horizontal blue streaks associated with anamorphic lenses. Kotulla notes that this part credits Keijiro Takahashi's KinoStreak. There are also scatter settings for a softer haze.

The Fuse can output the finished image, the glare alone, the diffraction pattern, the aperture shape, the scatter or the streak, which helps when building a composite in layers.

## Speed

On an Apple M-series Mac, an HD frame took 0.14 seconds at half resolution and 0.20 seconds at full resolution, including load and save. UHD took 0.50 and 1.50 seconds. The streak pass added about 5 milliseconds per HD frame. "The GPU takes the late shift painting all those little rays," Kotulla wrote.

## Getting it

td_Glare is available through the We Suck Less forum, the main community for Fusion tools, where users need to sign in. The file goes into Fusion's Fuses folder. Digital Production did not mention a price or licence. For artists who want lens glare that behaves like a real lens, it offers an alternative to generic glow effects.

Source: [Digital Production](https://digitalproduction.com/2026/12/04/fridays-for-fusion-td-glare/), 4 December 2026
