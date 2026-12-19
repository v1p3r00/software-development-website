---
title: "Sony patent application describes game-specific AI denoisers for ray tracing"
description: "Published December 17, US 2026/0406372 A1 covers fine-tuning a pre-trained ML denoiser for each game. It follows a more general Sony filing a week earlier."
cover: "/images/library/lib-gaming-controller-2/cover.webp"
coverAlt: "Pro game controller seen from the front"
coverCredit: "Photo: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Nintendo-Switch-Pro-Controller-FL.jpg"
tags: [it-news, gaming, playstation, ray-tracing]
date: 2026-12-19 07:21
image: /articles/ps6-patent-game-denoisers/share.jpg
---

A newly published Sony patent application describes a way to give individual video games their own AI-based denoisers for ray-traced graphics, rather than relying on one generic model for every title. The application, US 2026/0406372 A1, titled "Machine Learning Based Denoisers for Images," was published on December 17, 2026. It was first spotted by the patent tracking site Patentlyze and reported by Wccftech on December 18. Patent filings do not confirm products, and Sony has not linked the technology to any console.

## The problem it addresses

Ray tracing calculates how light bounces around a scene, but in real time a game can only afford to trace a small number of rays per pixel. The raw result is noisy, speckled and grainy, so games use a denoiser to reconstruct a clean image. Nvidia's DLSS Ray Reconstruction, for example, replaces several hand-tuned denoisers with a single AI model trained on large amounts of image data.

A general model has to work for every kind of scene and art style. Sony's application describes "provisioning application-specific denoisers," that is, taking a pre-trained machine learning denoiser and "fine tuning" it for one particular application before deploying it for real-time denoising.

## How the method works

The filing describes a teacher and student arrangement. A developer sends noisy test footage from the game to a cloud service. There, a large AI "teacher" model produces clean reference frames from that footage. A smaller "student" denoiser is then fine-tuned on the pairs of noisy and clean frames, learning the look of that specific game. The resulting student model runs inside the game, and according to the description it can process a frame in a few milliseconds.

The apparent aim is a denoiser small enough to run every frame, but trained on the look of the game it ships with. That matters on fixed console hardware, where every millisecond of the frame budget counts.

## A run of related filings

The application is the second Sony filing of this kind in about a week. Wccftech reported earlier on a more general Sony patent application for an AI denoiser that it compared with DLSS Ray Reconstruction. TweakTown, citing Patentlyze, also reported on December 15 on two other applications from Sony Interactive Entertainment: US 2026/0398177 A1, "Temporally Stable Monte Carlo Denoising Using a Generative Adversarial Network," which uses a discriminator that rejects flickering frame sequences to reduce ghosting, and US 2026/0398328 A1, which describes a model that adds bounced light to a cheap direct-light render.

TweakTown points out that neither of those filings names the PlayStation 6 and that Sony has shown no results from them. It calls it "hard to say whether these technologies will ever make it into a gaming system."

## What comes next

Large companies file patents on many ideas that never ship, and a published application is not a granted patent. Still, the cluster of filings shows that Sony is investing in machine learning for ray-traced rendering, an area where its current PlayStation 5 Pro already uses AI upscaling. Any confirmation of how these techniques might be used would most likely come with an official announcement of next-generation hardware, which Sony has not made.

## What it means for you

For players, nothing changes today. If the approach ever reaches a console, the practical benefit would be cleaner ray-traced lighting and reflections at a lower performance cost, tuned for each game. For now, treat the filings as a sign of research direction rather than a feature list for a future PlayStation.

Source: [Wccftech](https://wccftech.com/playstation-6-ray-tracing-boost-sony-patent-game-specific-denoisers-dlss-ray-reconstruction-equivalent/), [TweakTown](https://www.tweaktown.com/news/115297/sony-patents-ai-ray-tracing-denoiser-and-lighting-model-but-neither-names-the-ps6/index.html)
