---
title: "Linux comes close to macOS on Apple's M6 in the first Aurora Silicon benchmarks"
description: "Phoronix tested both systems on the same Mac mini. Linux won the graphics tests with SuperTuxKart, macOS led in Blender, AI and the overall average."
cover: "/images/library/lib-hw-mac-mini/cover.webp"
coverAlt: "Apple Mac mini desktop computer"
coverCredit: "Photo: Seasider53 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Mac_mini_2024_(cropped).jpg"
tags: [it-news, linux, hardware]
date: 2026-12-30 07:12
image: /articles/apple-m6-linux-vs-macos/share.jpg
---

Linux on Apple's M6 chip is already close to macOS in speed, according to tests that Phoronix published on December 28, 2026. The site ran both systems on the same Mac mini. macOS was faster in the overall average, but Linux won some of the tests, although its support for the M6 is only a first beta.

The Linux side used Aurora Silicon, a project that brings Linux to Macs with M1 to M6 chips. We wrote about its beta release on December 24.

## The test machine

The Mac mini had a 12-core M6 chip, 16 GB of memory and a 256 GB drive. It ran macOS 27.3.1 and then an Aurora Silicon edition based on Fedora 45, with the Linux 7.3 kernel and the KDE Plasma desktop.

Phoronix presents the results as charts. We therefore report which system was ahead, without exact scores.

## Where Linux was faster

- **Graphics.** Linux won all 12 charts in the racing game SuperTuxKart, from Full HD to 4K. The author found it impressive how well the game ran.
- **Scripting languages.** The PyBench test for Python and the PHPBench test for PHP both ran faster on Linux.
- **Some data processing.** In simdjson, which reads JSON files, Linux was ahead in two of six tests.

## Where macOS was faster

- **3D rendering.** Blender was faster on macOS in all five scenes, using only the processor.
- **Video and audio.** macOS led in x265 video encoding and WavPack audio encoding.
- **Local AI.** In the final set of language model tests, macOS with Apple's Metal interface was first in every chart. Phoronix still calls the text generation speed competitive. For some models, macOS also gave the first word sooner.
- **Other tasks.** macOS was quicker in the Stockfish chess program, common Git commands and the QuantLib finance test.

Some of the difference may not come from the operating systems themselves. In QuantLib, the author points out that macOS uses Apple's LLVM/Clang compiler and Linux uses GCC 16, so the programs were built with different tools.

## Power use and small faults

Power management also worked on the Mac mini. The whole computer used up to 54 watts at peak and dropped to 6 watts when idle. The noted problem was that some window effects on the KDE desktop were slow, while games and 3D programs ran well.

The author calls the outcome "an impressive showing", because Linux had never run on the M6 before this beta.

## What comes next

Phoronix plans a separate comparison of the M6 under Linux with AMD Ryzen and Intel Core Ultra processors. It also wants to follow how the results change in 2027 as Aurora Silicon is optimized further.

## What it means for you

Speed is no longer the main reason to avoid Linux on a new Mac. Maturity is. A beta can still have faults in areas that a speed test does not measure, such as sleep mode or accessories.

- Keep macOS on a Mac you need for work.
- If you want to try Linux on a spare machine, back up your data and check the project's list of supported features for your exact model.
- If you mainly render video, use Blender or run local AI, macOS was faster in these tests.

Source: [Phoronix](https://www.phoronix.com/review/apple-m6-macos-linux)
