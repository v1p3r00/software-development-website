---
title: "AMD starts Linux bring-up of NVE, a new Neural Video Engine likely meant for RDNA5 GPUs"
description: "New AMDGPU patches add NVE, a Neural Video Engine block that may replace VCN in RDNA5 graphics cards, with AV1, HEVC and H.264 encode and decode support."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Graphics card for a desktop computer"
coverCredit: "Photo: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-news, hardware, amd, linux]
date: 2026-12-12 07:13
image: /articles/amd-nve-neural-video-engine-rdna5/share.jpg
---

AMD has started adding support for a new video hardware block to its open source Linux graphics driver. Patches posted for review this week bring up NVE, which stands for Neural Video Engine, in the AMDGPU kernel driver. Phoronix reported the patches on Thursday, 10 December, and says the block is most likely meant for AMD's next generation of graphics chips, known in the driver as GFX13 and expected to be sold as RDNA5. AMD has not announced RDNA5 products or said anything public about NVE.

## What the patches show

The new code enables two versions of the block, NVE 0.5 and NVE 0.5.1. AMD's own patch descriptions call NVE a "multimedia engine". According to Phoronix, the supported codecs cover the usual modern formats. For decoding, NVE handles H.264 (MPEG-4 AVC), HEVC, JPEG, VP9 and AV1. For encoding, it supports AV1, HEVC and H.264. There are no references to the newer AV2 or H.266/VVC codecs in this first round of code.

The block also covers JPEG handling and video post-processing (VPP). Phoronix spotted a "VPP_ML" item in the code, which could point to machine learning based post-processing, though that is not confirmed. The patches also reference SMU15, the system management unit that is believed to go with GFX13 hardware.

When Phoronix first reported the patches, the site guessed that the N stood for "New" or "Next". It later corrected the story: "NVE stands for the Neural Video Engine." The patch link points to an AMD engineer, so the code comes from AMD itself.

## A successor to VCN

AMD has used its Video Core Next (VCN) block for video encoding and decoding since the Raven Ridge and Picasso APUs. VCN replaced the older UVD decoder and VCE encoder. So far, no VCN 6.0 patches have appeared for GFX13, so Phoronix expects NVE to take over the role of VCN in RDNA5 parts. A new name usually signals more than a minor revision, and the word "Neural" suggests the hardware is designed with AI and machine learning video processing in mind. AMD has not said what that will mean in practice, for example for upscaling, noise reduction or encoding quality.

The NVE work follows the first GFX13 graphics patches that AMD maintainer Alex Deucher posted on 9 November. That eight-patch series added more than 12,600 lines of code for GFX 13.0.1 and 13.0.4. AMD has also posted Display Core Next 6 (DCN6) patches for the display side of the same generation.

## When it will land

The NVE patches are now under review on the mailing list. They are not expected to make it into Linux 7.5 and will likely wait for Linux 7.6 at the earliest. That timeline fits AMD's usual practice of upstreaming driver support months before new hardware ships, so that Linux distributions can support the cards at launch.

## What it means for you

For Linux users, the early bring-up is good news. If AMD keeps this pace, RDNA5 cards should work with open source drivers and hardware video acceleration soon after release. For anyone who encodes or streams video, AV1 encoding stays in the feature list, while what the "Neural" part will add is not known yet. For now, the patches mainly confirm that AMD is preparing a redesigned video engine for its next GPUs.

Source: [Phoronix](https://www.phoronix.com/news/AMDGPU-Linux-Enabling-NVE), [Phoronix (GFX13 patches)](https://www.phoronix.com/news/AMDGPU-Patches-GFX13), [TechPowerUp](https://www.techpowerup.com/354637/amds-rdna-5-inches-closer-as-gfx13-support-lands-in-linux-driver-patches)
