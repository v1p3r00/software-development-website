---
title: "LZ4 1.12 is much faster on many files, but its developers warn about a flood of AI contributions"
description: "The compression tool's new release packs more than 300 commits into six weeks. The project says this pace, partly a reaction to AI-generated input, cannot last."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Program code on a computer monitor"
coverCredit: "Photo: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-news, open-source, ai]
date: 2026-12-26 07:32
image: /articles/lz4-1-12-ai-generated-code/share.jpg
---

Version 1.12.0 of the LZ4 compression software came out late on December 24, US time, less than two months after version 1.11. It contains more than 300 commits made in about six weeks since 1.11.1, and it brings large speed gains. The release notes also carry a warning: AI-generated requests and contributions are taking up a lot of the project's time.

LZ4 is an open-source compression format, library and command-line tool that puts speed ahead of the smallest possible file size.

## What the project says about AI

"Like the rest of the industry, LZ4 has faced a deluge of AI-generated requests and contributions of varying quality," the release notes say. Reviewing them took substantial time.

The project describes the work behind 1.12 as a one-off reaction. It produced many improvements in a short period, but the notes say this level of effort "is not sustainable in the long term".

The sources do not say how many of the 300 commits were written with AI, so the release should not be described as AI-made code. The project's point is about the volume and uneven quality of what arrives, and about the people who have to check it.

## The measured gains

The project tested the command-line tool on a computer with an AMD Zen 4 processor, using six threads and the silesia.tar test file. These are its own numbers, comparing 1.11.1 with 1.12.0:

- first byte of output at level 1: from 21.0 to 4.1 milliseconds
- first byte of output at level 9: from 242 to 33 milliseconds
- memory use in a pipe: from 62 to 9 MB
- 50 files of 4 MB at level 1: from 451 to 119 milliseconds
- 200 files of 1 MB at level 1: from 453 to 232 milliseconds

Compressed files are also slightly smaller, by 0.07 percent at level 1 and 0.14 percent at level 9. Decompressing or testing data made up of several or small frames, the units LZ4 stores data in, can be up to five times faster.

## Changes to check before upgrading

The command-line tool now writes linked blocks of 256 KB by default, and the default number of threads has changed. It is also more careful with symbolic links and with overwriting existing files.

One change affects developers directly. Programs that decompress data in place, in the same memory area, need to be recompiled, because the project enlarged the safety margin for this method. The checks on incoming data in the frame format are stricter as well. Building with CMake now requires at least version 3.10.

There are new functions for progressive decoding and for skipping checksums. Windows on ARM64 is now covered by automatic tests and gets its own packages.

## Why it matters for your business

Compression libraries often sit deep inside databases, backup tools and other software, so you may use LZ4 without having installed it yourself. If your own code uses it, read the release notes, recompile if you decompress in place, and test with your own data, because the published numbers come from one machine.

The warning deserves attention too. Your systems may depend on small open-source projects where a few people review every change. If your team sends AI-assisted fixes to such projects, test them first, keep them small and explain them clearly. If you depend heavily on a project, consider supporting it with money or working time.

Sources: [LZ4 1.12.0 release notes](https://github.com/lz4/lz4/releases/tag/v1.12.0), [Phoronix](https://www.phoronix.com/news/LZ4-1.12-Released)
