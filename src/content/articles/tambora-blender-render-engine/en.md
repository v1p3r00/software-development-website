---
title: "Free Tambora engine brings game-style ray tracing to Blender and cuts animation render times"
description: "The experimental add-on rendered still images up to 5.6 times faster than Cycles in its developer's tests. The gains for animation come with lower quality."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Engineer working on a 3D model at a computer"
coverCredit: "Photo: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-news, 3d-graphics, open-source]
date: 2027-01-01 07:02
image: /articles/tambora-blender-render-engine/share.jpg
---

Independent developer ZDisket has released Tambora 0.1.0, a free and open-source render engine for Blender 5.3. It uses ray tracing methods known from video games to speed up animation and to show a ray-traced preview in real time. Wccftech reported on it on December 31, 2026.

In the developer's tests on an Nvidia GeForce RTX 5090, still images were finished up to 5.6 times faster than with Cycles, Blender's own ray tracing engine. Independent measurements are not available yet.

## Fewer rays, more denoising

Cycles calculates how light travels through a scene. It sends many rays for each pixel, and the picture becomes cleaner with every sample. That is accurate but slow.

Games have a few milliseconds for each frame, so they send only a handful of rays. The result is grainy, and a denoising program cleans it up. Tambora works in a similar way. Its Fast Animation mode uses 8 samples per pixel, and the Quality mode typically uses up to 32. Intel's Open Image Denoise 3 then removes the grain.

The engine aims for a picture that looks right. It does not try to match Cycles exactly, and light passing through glass is simplified.

## What the numbers say

Wccftech lists these results from the developer's tests:

- **Preview:** 36 frames per second in the Barbershop demo scene, with upscaling.
- **Animation:** 624 Full HD preview frames in 33 seconds.
- **One minute of Barbershop:** an estimated 13 minutes, against 12.4 hours in Cycles.

The last comparison needs care. The two engines ran with different quality settings, and Tambora loses some fine detail. The time is also an estimate.

The lead is smaller in other conditions. With Blender's Persistent Data option, which keeps the scene in memory between images, the advantage for still images falls to 3.5 times. Cycles was faster in two of the seven scenes tested.

## Hardware and limits

Tambora runs on Windows 10 and 11 and on Linux. It is based on Vulkan, an open graphics standard, so it is not tied to Nvidia. The project lists Nvidia RTX, AMD Radeon RX 6000 and newer, and Intel Arc cards. So far, only Nvidia cards have been tested. Older cards can use a simpler mode without ray tracing.

The project page warns that things will break in this version. Grain can remain in fog, on thin chrome parts and in rooms lit only through windows. Open Shading Language is not supported.

The code was written with the AI tool Claude Code, which the project states openly. It is released under the GPL 3.0 or later, and some included components have their own licenses. Images made with it belong to the user.

## Why it matters for your business

Rendering time costs money, either as electricity and hardware or as a bill from a render farm. A studio that makes product videos or architectural walkthroughs could use a fast engine for drafts and approvals.

- **Use it for previews first.** Show clients movement and camera work from Tambora, and render the final version in Cycles.
- **Test your own scenes.** Glass, fog and dark interiors are the weak points, so compare them side by side.
- **Keep project copies.** Do not install a 0.1 version on a computer with a deadline the next day.
- **Check your card.** If you have AMD or Intel graphics, expect to be one of the first testers.

Source: [Wccftech](https://wccftech.com/new-open-source-blender-render-engine-tambora-uses-gaming-optimized-ray-tracing-slashes-animation-rendering-times-from-hours-to-minutes/), [Tambora on GitHub](https://github.com/ZDisket/Tambora)
