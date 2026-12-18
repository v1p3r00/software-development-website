---
title: "Mold author's research makes Linux programs load 2.7 to 11 times faster"
description: "Rui Ueyama and Takahiro Shinagawa split program loading between linker, loader and kernel. FFmpeg reaches main in 20 ms instead of 104 ms."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, open-source, performance]
date: 2026-12-18 07:12
image: /articles/linux-program-loading-faster-research/share.jpg
---

Rui Ueyama, the lead developer of the Mold linker, and Takahiro Shinagawa of the University of Tokyo have published research showing that Linux programs can start 2.7 to 11 times faster with changes to the linker, the dynamic loader and the kernel. Their paper, "Faster Program Loading on Linux", was posted on arXiv on 15 December 2026 and covered by Phoronix the next day. In one example, FFmpeg reaches its main function in 20 ms instead of 104 ms.

## The problem

"Loading a program on Linux is slow if the program depends on many or large shared libraries," the paper's abstract begins. Before a program can run, the dynamic loader builds its full memory image one step at a time. It looks up every imported symbol across the shared libraries and applies relocations. For large applications this can take 100 ms or more before the program even reaches main, and that is with all files already in the page cache.

Ueyama is well placed to attack the issue. Before Mold, which is known as one of the fastest linkers available, he worked on LLVM's LLD linker.

## How the new design works

The authors spread the work across three components instead of leaving it all to the loader at start-up:

- The linker records which shared library defines each imported symbol, so the loader no longer has to search for it.
- The linker stores relocations in a form the kernel can apply, and the kernel applies them lazily, the first time a page is accessed.
- The loader maps files and resolves symbols using multiple threads.

Two design choices matter for adoption. The ELF changes are backward compatible, so binaries produced by their linker still load on an unmodified Linux system, only without the speedup. And unlike prelinking, an older technique to speed up loading, the design keeps working with address space layout randomisation (ASLR), an important security feature.

## The results

The prototype was tested on twelve programs, including FFmpeg, Clang and LibreOffice. They loaded 2.7 to 11 times faster. Because relocations are only applied to pages the program actually touches, programs that return from main immediately also exit with 26 to 76 percent less private dirty memory.

Phoronix lists other large applications that tend to suffer from slow loading and could benefit, among them Node.js, GIMP, Okular, Octave, Wireshark, Inkscape, MPV and Blender.

## What comes next

The work is a research prototype so far. Phoronix does not say whether code or patches have been published, and getting the changes into real systems requires cooperation between linker developers, the people who maintain the dynamic loader and the Linux kernel community. Phoronix's Michael Larabel writes that he hopes to see the approach picked up by linkers, loaders and the kernel in 2027.

For users, the gain would show up as faster start times for large desktop applications and developer tools, and for compiler-heavy workflows where tools like Clang are started thousands of times during a build.

Source: [Phoronix](https://www.phoronix.com/news/Linux-Faster-Program-Loading), [arXiv](https://arxiv.org/abs/2612.23814)
