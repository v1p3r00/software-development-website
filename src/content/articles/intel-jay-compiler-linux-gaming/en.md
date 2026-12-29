---
title: "Intel's new Jay compiler speeds up games and local AI on Linux with Arc graphics"
description: "Phoronix compared Jay with the older BRW compiler on Battlemage and Panther Lake. Mesa 26.3 already switches it on by default for Xe2 and Xe3 graphics."
cover: "/images/library/lib-hw-gpu-card-2/cover.webp"
coverAlt: "Passively cooled graphics card with HDMI output"
coverCredit: "Photo: Joydeep / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_NVIDIA_GeForce_210_silent_graphics_card_with_HDMI.JPG"
tags: [it-news, linux, graphics, gaming]
date: 2026-12-29 07:10
image: /articles/intel-jay-compiler-linux-gaming/share.jpg
---

Intel's new shader compiler for Linux, called Jay, brings measurable gains in games, graphics tests and local AI, according to a Phoronix comparison published on December 27, 2026. Michael Larabel tested it against its predecessor, BRW, on an Arc Pro B70 graphics card and on a laptop with Panther Lake graphics. People with recent Intel graphics and Mesa 26.3 already use Jay, because it is on by default.

## What a shader compiler does

Games and AI programs send small programs, known as shaders, to the graphics chip. The driver has to translate them into instructions that the chip understands. A better translation means that the same hardware finishes the same work sooner.

On Linux, this is the job of Mesa, the collection of open source graphics drivers. BRW is Intel's older compiler there. Jay has been in development for about a year. The work is led by Alyssa Rosenzweig, who joined Intel in 2025.

Both of Intel's current Mesa drivers use Jay: ANV for Vulkan and Iris for OpenGL.

## What the tests show

The desktop part of the test used the Arc Pro B70, a Battlemage card, with CachyOS and Mesa 26.3. The programs included:

- games such as Cyberpunk 2077, DiRT Rally 2.0 and HITMAN
- graphics tests such as 3DMark, GPUScore and GravityMark
- ParaView, which displays scientific data
- the AI software Lemonade with Llama.cpp over Vulkan

The laptop was a Framework Laptop 13 Pro with a Core Ultra X9 388H and built-in Arc B390 graphics. In the results published for it, including GravityMark, DDraceNetwork, yquake2 and GPUScore, Jay was the fastest each time. Larabel's conclusion is that Jay "is looking quite good" on Xe2 and newer graphics.

The exact results are in charts that we could not read as text, so we do not quote gains for single games. As a guide, Phoronix reported in September that Jay was about 10% faster than BRW on general workloads.

## Less waiting for shaders

The compiler itself also works faster. The September report says that compile times in the Fossil test were 55% shorter than with BRW and 66% shorter than with Intel's Windows driver. This can shorten the "preparing shaders" screens in games, although how much you notice depends on the title.

## Which hardware benefits

Jay is on by default for Xe2 and Xe3 graphics. That covers Battlemage cards and the graphics built into Lunar Lake and Panther Lake processors. Support for much older chips, back to the Skylake generation, has only been mentioned as a possibility. The current focus is on newer hardware.

## What it means for you

Check your Mesa version first. You need 26.3 or newer, and it is wise to take the latest point release. [Mesa 26.3.3](/articles/mesa-26-3-3-released/) fixed several faults on Intel graphics, among them problems in Crimson Desert and Dune: Awakening.

If a game shows wrong images after the update, you can go back to the old compiler for that program. Set the environment variable `anv_disable_jay=true` for Vulkan and start the game again. When the fault disappears, report it to the Mesa project with the name of the game and your graphics chip.

Sources: [Phoronix review](https://www.phoronix.com/review/intel-jay-linux), [Phoronix on Panther Lake](https://www.phoronix.com/review/intel-jay-linux/6), [Phoronix, September 2026](https://www.phoronix.com/news/Mesa-26.3-Intel-Jay-Compiler)
