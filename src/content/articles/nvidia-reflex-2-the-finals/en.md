---
title: "NVIDIA Reflex 2 finally launches in THE FINALS, nearly two years after its CES reveal, but without Frame Generation support"
description: "THE FINALS is the first game with NVIDIA Reflex 2 and Frame Warp. NVIDIA's test shows latency falling from 26 to 13 ms, but DLSS Frame Generation is not yet supported."
cover: "/images/library/lib-gaming-esports/cover.webp"
coverAlt: "Racing esports players at simulator rigs during a live event"
coverCredit: "Photo: Matti Blume / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DTM_esports,_EMS_2024,_Essen_(P1031995).jpg"
tags: [it-news, gaming, nvidia]
date: 2026-12-11 07:27
image: /articles/nvidia-reflex-2-the-finals/share.jpg
---

NVIDIA released Reflex 2, the second generation of its latency reduction technology, on Thursday, 10 December, with Embark Studios' free-to-play shooter THE FINALS as the first supported game. The launch comes nearly two years after NVIDIA first showed the feature at CES in January 2025. Reflex 2 works on all GeForce RTX graphics cards and RTX Spark systems, but for now it cannot be used together with DLSS Frame Generation.

When NVIDIA announced Reflex 2 in January 2025, it named THE FINALS and VALORANT as the first titles that would get it. Since then the feature has been quiet, and players waited for a release date that never came. THE FINALS, which launched on 8 December 2023, now gets it almost exactly on the game's third anniversary.

## How Frame Warp works

The core of Reflex 2 is a technique NVIDIA calls Frame Warp. The original Reflex cuts latency by keeping the CPU and GPU in sync so frames do not wait in a render queue. Frame Warp goes one step further. While the GPU is still rendering a frame, the CPU takes the most recent mouse or controller input and calculates where the camera should be for the next frame. Just before the finished frame is sent to the display, Frame Warp shifts it to that newer camera position.

Shifting the image leaves small gaps at the edges, in areas of the scene that were not visible in the original frame. NVIDIA fills them with a predictive rendering algorithm that uses camera, color and depth data from earlier frames. According to NVIDIA, "Players see the rendered frame with an updated camera perspective and without holes," which the company says helps players aim and track enemies more precisely.

Wccftech points out an important limit: Frame Warp "reduces camera rotation latency, not click latency." The view reacts faster when you move the mouse, but the time between pressing the fire button and the shot registering is not reduced in the same way.

The technique builds on work by NVIDIA's esports research team. GamingOnLinux reports that the study found updating frames with more recent mouse input removed 80 ms of added latency and let players finish an aiming test 30 percent faster.

## The numbers

NVIDIA's figures for THE FINALS, published by Wccftech, show a clear step down. With Reflex off, system latency was 50 ms. With the original Reflex it was 26 ms, and with Reflex 2 and Frame Warp it fell to 13 ms. NVIDIA says Reflex 2 halves latency compared with Reflex 1.

The company also ran a CPU-bound test on a GeForce RTX 5090 at 1080p, with the game averaging 246 frames per second. There, Reflex 1 stayed at 17 ms and could not go lower, while Reflex 2 brought latency down to 13 ms. Players can measure the effect themselves with NVIDIA's FrameView app.

NVIDIA recommends using Reflex 2 only when the game runs above 70 frames per second with an uncapped frame rate. At lower frame rates the gaps Frame Warp has to fill get larger, which can hurt image quality.

## The Frame Generation gap

Reflex 2 currently does not work with DLSS Frame Generation. Wccftech notes that many competitive THE FINALS players switch Frame Generation off anyway because generated frames add latency, but it adds that NVIDIA's wording suggests support is being worked on. No date was given.

NVIDIA also plans to release a Reflex 2 SDK so that any developer, and modders, can integrate the feature. The company only said this would happen soon.

On Linux, the picture is open. GamingOnLinux writes that "It's not currently clear how well NVIDIA Reflex 2 will work with Proton just yet." THE FINALS is rated Playable on Steam Deck, but Reflex 2 is an NVIDIA feature, so it does not apply to the Deck's AMD hardware.

## What it means for you

If you play THE FINALS on a GeForce RTX card and already get well over 70 frames per second, Reflex 2 is worth turning on. The gain is largest for mouse aiming in fast shooters. If you rely on Frame Generation to reach playable frame rates, you will have to choose between the two features for now. For other games, adoption depends on the SDK, so do not expect a quick wave of support until NVIDIA publishes it.

Source: [GamingOnLinux](https://www.gamingonlinux.com/2026/12/nvidia-reflex-2-released-with-the-finals-as-the-first-supported-game/), [Wccftech](https://wccftech.com/nvidia-reflex-2-arrives-the-finals-dlss-frame-generation/), [TechPowerUp](https://www.techpowerup.com/330822/nvidia-reflex-2-with-new-frame-warp-technology-reduces-latency-in-games-by-up-to-75-coming-to-the-finals-and-valorant)
