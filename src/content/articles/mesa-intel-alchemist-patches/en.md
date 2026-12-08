---
title: "Mesa patches speed up Intel Alchemist graphics on Linux"
description: "Eighteen patches in Mesa 26.1 also fix corruption on DG2 GPUs."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Stickers and pins about Linux and free software on a table"
coverCredit: "Photo: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-news, linux, gpu, open-source]
date: 2026-01-28 14:45
---

New patches for Mesa, the open source graphics driver stack used on Linux, can dramatically speed up some games on Intel's Arc Alchemist graphics cards and Meteor Lake integrated graphics. Wccftech reported on 28 January 2026, citing Phoronix, that one test showed a 260 percent performance gain. The changes have been merged for Mesa 26.1.

## What the patches change

Francisco Jerez, an engineer on Intel's open source graphics driver team, submitted a series of 18 patches. They add partial resolves for HiZ-CCS surfaces, a compressed format Intel GPUs use for depth buffers. Until now, Mesa resolved the entire depth buffer when a game needed to read depth data. With the patches it resolves only the regions a workload actually needs.

This keeps the HiZ and CCS compression active while depth data is sampled. According to the report, that avoids corruption issues and reduces memory traffic, which is often the limit on GPU performance.

## The 260 percent figure

The headline number comes from a single test. A trace of NBA 2K23 running in DirectX 11 at 4K with ultra settings "improves performance by a whopping 260% on Gfx12.5 parts", according to the figures cited by Phoronix and Wccftech. Gfx12.5 is the graphics architecture of the Alchemist GPUs and Meteor Lake.

Only one game was analysed, so it is unclear how much other titles will benefit. Wccftech wrote that older Intel hardware could see gains in similar situations. The improvements apply to Linux only, because Mesa is not used on Windows.

## A long road

According to Phoronix, the patch series had been in development since September 2024, more than a year before it was merged. The merge request is public on the freedesktop.org GitLab, where Mesa is developed.

Also reported by: [Phoronix](https://www.phoronix.com/news/Intel-DG2-MTL-Whopping-260p)

Source: [Wccftech](https://wccftech.com/new-mesa-linux-patches-reportedly-deliver-up-to-260-performance-boost-on-intel-alchemist-graphics/), 28 January 2026
