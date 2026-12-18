---
title: "Open-source UnhobbleX spreads legacy PhysX across up to 32 CPU threads in classic PC games"
description: "A GitHub developer's free tool patches old PhysX runtimes so games like Batman: Arkham City and Borderlands 2 run physics on many CPU cores."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Graphics card for a desktop computer"
coverCredit: "Photo: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-news, modding, gaming, physx, pc-gaming]
date: 2026-12-18 07:07
image: /articles/physx-multicore-unhobblex/share.jpg
---

An independent developer who goes by "villevu" on GitHub has released UnhobbleX, an open-source tool that makes old PhysX games run their physics on many CPU cores instead of one. The project modifies supported legacy PhysX runtimes so that physics calculations are spread across up to 32 CPU threads, Wccftech reported on December 17, 2026. Free downloads are available on the project's GitHub releases page, and the developer describes it as a work in progress.

## The single-core problem

PhysX is NVIDIA's physics engine, and in the late 2000s and early 2010s many games used it for extra effects such as debris, cloth, smoke and particles. Those effects were designed to run on NVIDIA GPUs. When a player had no supported NVIDIA card, or turned GPU PhysX off, the work fell back to the CPU. According to the article, that legacy CPU path is single-threaded and relies on old x87 floating-point instructions, so even a modern processor with many cores ends up using only one of them for physics. The result is often a sharp frame rate drop as soon as explosions or debris fill the screen.

The issue has become more visible recently. NVIDIA dropped 32-bit CUDA support with its Blackwell-based GeForce RTX 50 series, which removed GPU acceleration for older 32-bit PhysX titles on those cards. Owners of the newest NVIDIA GPUs, as well as AMD Radeon and Intel Arc users, have been left with the slow CPU path or with adding a second, older NVIDIA card just for physics.

## What UnhobbleX changes

UnhobbleX offers two modes. The standard multithreaded mode keeps the original physics effects intact and only changes how the work is scheduled. An experimental UnhobbleX+ mode adds game-specific optimizations that can improve speed further, at a possible cost to visual accuracy.

The developer says the multithreaded CPU mode can "even outperform GPU-accelerated PhysX in certain scenarios," because the GPU is then free to spend all its time on rendering. The article does not include a benchmark table. The feature image shows a gun-firing scene running at 15 frames per second with stock PhysX and 200 frames per second with UnhobbleX. The test system used an AMD Ryzen 7 3700X and a GeForce RTX 3090 with PhysX set to run on the CPU. Wccftech points out that the 3700X launched in 2019 and that it is not yet clear how well the tool scales on current CPUs.

## Supported games

The current list covers Borderlands 2, Metro 2033, Metro: Last Light, Batman: Arkham Asylum, Batman: Arkham City, Mafia II Classic, the Mafia II public demo, Mirror's Edge and the Cryostasis tech demo. The Metro Redux editions are not supported. Several of these, including Borderlands 2, Batman: Arkham City and Metro 2033, are among the best-known showcases of GPU PhysX effects.

## Reactions

The project was also shared on the r/pcgaming subreddit under the title "Fixing the single core problem in PhysX." Because the tool runs entirely on the CPU, it is of interest to players on non-NVIDIA hardware who could never run the full effects smoothly before.

## What it means for you

If you own one of the supported games and have a CPU with several cores, UnhobbleX may let you turn PhysX effects on without the usual slowdown, whatever GPU you use. It is a community project in progress, so expect bugs, keep a backup of the original game files and check the GitHub page for the current game list before installing.

Source: [Wccftech](https://wccftech.com/developer-fixes-nvidia-physxs-longstanding-single-core-cpu-bottleneck-delivering-performance-that-can-even-surpass-gpu-accelerated-physx/), [UnhobbleX on GitHub](https://github.com/villevu/UnhobbleX)
