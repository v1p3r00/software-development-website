---
title: "Felix86 runs x86 software on RISC-V at up to 83% of native speed, with 200 games working"
description: "Version 27.01 of the open-source emulator is about twice as fast as a year ago. Big games do start, but most still run well below 30 frames per second."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, open-source]
date: 2027-01-02 07:11
image: /articles/felix86-risc-v-games-83-percent/share.jpg
---

The developers of felix86 released version 27.01 of their emulator on January 1, 2027. The open-source program runs Linux and Windows games built for x86 processors on RISC-V machines, and in the best benchmark it now reaches 83% of native speed.

That record needs context. It comes from 7-Zip decompression, a processor test. Across the whole set of benchmarks the average is about two thirds of native speed, and the games tested are still slow.

## What the emulator does

RISC-V is an open instruction set that anyone can use to design a processor. PC games are compiled for x86 chips from Intel and AMD, so a RISC-V processor cannot run them directly. Felix86 translates the x86 instructions while the program runs.

The benchmark table compares translated programs with native RISC-V builds of the same software:

- 7-Zip decompression: 83% of native speed, up from 44% a year ago
- 7-Zip compression: 79%, up from 45%
- Coremark: 76%, up from 28%
- x264 video encoding: 63%, up from 32%
- SQLite: 42%, up from 28%

On average, version 27.01 is about twice as fast as version 26.01 from a year earlier.

## How games run

The project now lists 200 titles as working. Assassin's Creed Origins, Ghost of Tsushima, Red Dead Redemption and War Thunder are among them. In this list, "working" means no bugs or crashes. It does not promise good speed.

The developers' own measurements show the limits. Assassin's Creed Origins averaged about 26 frames per second, The Witcher 3 about 22 and Ghost of Tsushima about 12. The release notes do not name the test hardware, and the author is asking for better RISC-V hardware.

## Less stutter with a shared cache

The biggest technical change is an experimental shared code cache. Until now every thread of a game kept its own translated code, so the same work was done several times. With the new option, threads share it.

In Assassin's Creed Origins this cut the slowest frame from 366 to 130 milliseconds and reduced memory used for code from 498 to 275 MB. The game also started 21 seconds sooner. Average frame rate fell slightly, from 26.6 to 25.9. In Ghost of Tsushima, the number of very long frames went up, so the option is off by default.

Games that use Ubisoft Connect now start thanks to a workaround, and a cleaner fix is planned. Steam's Big Picture mode also works.

## What it means for you

If you want to play games, an x86 PC or a Steam Deck remains the sensible choice. Felix86 is interesting today for developers, testers and owners of RISC-V boards who want to run programs that exist only for x86.

If you have such a board, you can try the shared cache by setting `FELIX86_SHARED_CODE_CACHE=1`. The project also asks users to test games and report results, because many titles may work without being on the list.

For the RISC-V world, the emulator removes one obstacle. New processor types often struggle because software is missing, and translation gives users access to old programs while native versions are being made.

Source: [felix86](https://felix86.com/felix86-27-01/), [Phoronix](https://www.phoronix.com/news/Felix86-83p-Native-Performance)
