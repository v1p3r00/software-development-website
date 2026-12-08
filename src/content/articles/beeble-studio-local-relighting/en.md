---
title: "Beeble Studio relights 4K footage on your own GPU"
description: "The Windows app runs the SwitchLight 3.0 model locally."
cover: "/images/library/lib-creative-video-edit/cover.webp"
coverAlt: "Video editing room at a radio station"
coverCredit: "Photo: Joe Mabel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:KEXP_studio_03_-_video_editing_room.jpg"
tags: [it-news, creative-tools, ai, video-production]
date: 2025-12-17 10:15
---

Beeble has launched Beeble Studio, a desktop application that runs its AI relighting technology on local workstations instead of in the cloud. CineD reported the launch on 17 December 2025. The app uses Beeble's new SwitchLight 3.0 model and can process footage at full 4K resolution.

## Relighting footage after the shoot

Beeble's technology extracts physically based rendering (PBR) maps from ordinary video: normals, base colour, roughness, metallic, specular, alpha and depth. With these maps, live-action footage can be relit in post-production as if it were a 3D asset. CineD names virtual production, VFX compositing and matching live-action plates to computer graphics as typical uses.

## Why run it locally

Until now, Beeble's processing ran on cloud servers, which meant uploading and downloading very large files. Beeble Studio runs the SwitchLight 3.0 model on the user's own GPU. That removes the transfer step and keeps sensitive footage on the premises, which CineD highlights as a security advantage. The desktop version allows unlimited 4K rendering without credit limits or file size restrictions.

The app can process sequences of up to one hour, or about 100,000 frames, at full 4K. It exports multi-channel 16-bit EXR files that contain all passes in one file. A render queue lets users line up several jobs and process them one after another.

## SwitchLight 3.0

According to Beeble, SwitchLight 3.0 was trained on a dataset ten times larger than its predecessor. The company calls it a "true video model" because it processes several frames at once rather than one frame at a time. Beeble says this improves temporal consistency, with less flicker and more stable backgrounds and surface textures, as well as better facial detail and more accurate PBR maps. The model is also being rolled out on Beeble's cloud platform.

## Price and requirements

Beeble Studio is available now for Windows. It needs a powerful NVIDIA graphics card. Pricing starts at $500 per year for independent creators and $3,000 per year for professional facilities.

Source: [CineD](https://www.cined.com/beeble-studio-launches-with-local-4k-ai-relighting-and-switchlight-3-0-engine/), 17 December 2025
