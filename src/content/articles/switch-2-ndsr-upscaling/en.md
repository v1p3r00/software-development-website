---
title: "Switch 2 dataminer uncovers NDSR, Nintendo's own neural upscaler that works alongside DLSS"
description: "OatmealDome says NDSR runs on the Switch 2's Tensor Cores and handles the final step to 4K in Xenoblade, easing the cost of NVIDIA's DLSS."
cover: "/images/library/lib-gaming-handheld/cover.webp"
coverAlt: "Handheld game console with a large screen"
coverCredit: "Photo: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:PlayStation-Vita-1101-FL.jpg"
tags: [it-news, gaming, nintendo]
date: 2026-12-10 07:14
---

Nintendo has built its own AI-based upscaler for the Switch 2, and some of its first party games already use it next to NVIDIA's DLSS. The technology, called NDSR, was documented by OatmealDome, a well known dataminer of Switch and Switch 2 software, in a blog post covered by Wccftech on 9 December. According to the findings, NDSR helps games such as Xenoblade Chronicles 3: Nintendo Switch 2 Edition reach 4K output while keeping the heavier DLSS work at a lower resolution.

## What NDSR does

OatmealDome describes the tool directly: "NDSR is a neural network-based spatial upscaler built for the Switch 2." It works in two steps. First it applies SMAA anti-aliasing, then a neural network scales the image by a fixed multiplier, for example 1.5x or 2x. According to the post, "the neural network is accelerated using the Tensor Cores found in the Switch 2's GPU", the same type of hardware unit that runs DLSS.

The word spatial matters. NDSR looks only at the current frame and does not use motion vectors or data from previous frames. That puts it in a different category from DLSS, which is a temporal technique that rebuilds detail from several frames. Wccftech compares NDSR instead with AMD's FSR 1 and other single-frame upscalers. It is therefore less a rival to DLSS than a partner for it.

The datamine found three variants. The normal version requires the output to be exactly the input multiplied by the network's scale, so a 1440p image with the 1.5x network becomes 4K. A version labelled VR, which has nothing to do with virtual reality according to the post, allows mismatched sizes and fixes the difference with bilinear scaling, with optional sharpening and dithering. A VR Light variant takes an image and a target resolution and picks the smallest network at or above the real ratio. A 900p to 1440p job, about 1.6x, would use the 1.714x network and then be scaled to fit.

## Which games use it

According to the findings, Mario Kart World used NDSR, but only in Photo Mode. Xenoblade Chronicles 3: Nintendo Switch 2 Edition uses it together with DLSS, and the remake of The Legend of Zelda: Ocarina of Time uses the VR Light variant.

The Xenoblade case shows the logic. Wccftech, citing Digital Foundry, notes that the game renders at a base of 720p docked and 468p in handheld mode. Asking DLSS to reconstruct all the way to 4K from such low resolutions would be expensive on a portable chip. Instead, DLSS handles the temporal reconstruction at a moderate resolution, and NDSR performs the final, cheaper jump to 4K. Wccftech says this helps first party games target 4K at 60 frames per second when docked.

This fits earlier findings about upscaling on the console. In October 2025, Tom's Hardware reported Digital Foundry's conclusion that the Switch 2 uses two forms of DLSS, a fuller CNN-based model limited to 1080p output and a "DLSS Light" version for going beyond 1080p at roughly half the frame time cost. NDSR adds a third, Nintendo-made tool to that set.

Wccftech also argues that owning its own upscaler gives Nintendo a hedge if a future console does not use NVIDIA hardware. That is the outlet's reading, not a statement from Nintendo.

## What it means for you

For Switch 2 owners, NDSR is one reason some Nintendo games look sharper on a 4K TV than their internal resolution would suggest. It also explains why image quality can vary between titles, since each game can combine DLSS, NDSR and other methods differently. Because NDSR works on single frames without motion data, it can only sharpen and enlarge what the previous step produced. The fine detail still has to come from DLSS or from the game's own rendering.

Source: [Wccftech](https://wccftech.com/nvidia-dlss-nintendo-switch-2-ndsr-upscaling-4k-60-fps/), [Tom's Hardware](https://www.tomshardware.com/video-games/nintendo/nintendo-switch-2-supports-two-different-types-of-nvidia-dlss-a-second-light-version-for-upscaling-beyond-1080p-along-with-the-standard-pc-like-cnn-model)
