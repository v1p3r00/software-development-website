---
title: "Mold 3.1 brings its fast linker to macOS and Windows, claiming up to 5x speed over lld-link"
description: "The new version adds beta support for both systems. On macOS its developer measures a 1.7x advantage over Apple's linker when building Chromium."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Program code on a computer monitor"
coverCredit: "Photo: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-news, open-source, programming]
date: 2026-12-25 07:04
image: /articles/mold-3-1-macos-windows/share.jpg
---

Mold, a linker known for its speed on Linux, now also works on macOS and Windows. Developer Rui Ueyama released version 3.1 on December 24 with beta support for the two systems. According to the release notes, it links the Chromium browser on Windows 4 to 5 times faster than LLVM's lld-link.

A linker is the tool that joins the compiled pieces of a program into one executable file. In large projects it runs after every small change, so a slow linker means developers sit and wait.

## The claimed speeds

The figures come from the project itself:

- **macOS, Chromium:** 1.7 times faster than Apple's ld
- **Windows, Chromium:** 4 to 5 times faster than LLVM's lld-link
- **Windows, Godot game engine:** 4.5 times faster than Microsoft's link.exe

Phoronix reports that both Chromium and the Clang compiler can already be linked on the two new platforms.

## How to try it

On macOS, Mold supports Apple's ARM64 chips and older x86-64 Macs. Developers using Clang add the `-fuse-ld=mold` option. On Windows only x86-64 is supported so far, and `mold-link.exe` and `mold-lib.exe` take the place of Microsoft's `link.exe` and `lib.exe`.

Mold 3 was rewritten in Rust, and version 3.1 can be installed from the Rust package registry with `cargo install mold`. Ready-made packages were also added for ARM64 Macs and for Linux systems based on musl, such as Alpine.

## Smaller debug files and lower memory use

The new `--compact-debug` option shrinks debug information in exchange for a longer linking time. Uncompressed debug data became 33% smaller for Godot, 31% for Clang and 18% for Firefox.

An updated memory allocator lowers peak memory use by 8 to 14% when linking release builds of Chrome, Clang and Firefox. Mold now supports ARM64 control flow protection as well, and warns about program segments that are both writable and executable, which is a security risk.

The release also fixes a sporadic crash on large programs such as Chrome, along with a fault that made some finished programs crash at startup.

## Why it matters for your business

Faster linking does not make the finished software any quicker. It shortens the wait during development and in automated builds, where the time also costs money if you pay for build servers by the minute.

The gain is noticeable mainly in large C, C++ or Rust projects. A website or a small app will hardly benefit. Because the macOS and Windows versions are in beta, try them first in development builds and compare the results with your current linker. Keep the proven tool for the versions you send to customers.

Sources: [Phoronix](https://www.phoronix.com/news/Mold-3.1-Linker), [GitHub](https://github.com/rui314/mold/releases/tag/v3.1.0)
