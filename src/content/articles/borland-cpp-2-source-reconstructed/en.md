---
title: "Borland C++ 2.0 compiler source rebuilt from the binaries"
description: "The borland-reborn project says its source builds byte-identical copies of the original tools. A Claude Code based tool called Exhume helped."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Close-up of an electronic circuit board"
coverCredit: "Photo: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-news, security, reverse-engineering, dev]
date: 2026-11-13 17:15
---

A developer known as Abedegno has reconstructed the source code of Borland C++ 2.0, the 1991 compiler toolchain, from the original binaries, and says the result is byte-perfect. Maya Posch covered the project for Hackaday on 13 November 2026.

## A lost commercial compiler

Borland C++ followed Turbo C++ and was one of the most popular C and C++ development environments for DOS in the early 1990s. Version 2.0 came out in 1991. Because it was a commercial product, Borland never released its source code. Anyone who wanted to study how it worked, fix bugs or port it had only the compiled programs.

## How it was rebuilt

The project, called borland-reborn, is on GitHub. According to Hackaday, the source was created "from the original toolchain binaries" using Exhume, a separate tool by the same developer that the article describes as "Claude Code-based", meaning it uses Anthropic's AI coding agent to help turn machine code back into readable source. The repository includes a document, HOW-IT-WORKS.md, that explains the process. Hackaday does not go into the technical details, such as how much was decompiled automatically and how much was checked by hand.

## Byte-perfect, as claimed

The key claim is that the reconstruction is "a byte-perfect recreation." In practice, that means programs built with the recreated toolchain are identical, byte for byte, to those built with the original. That is a much stronger result than source code that merely behaves the same, because it shows the reconstruction reproduces the original compiler's exact output. The article does not say whether anyone has verified this independently.

## Open questions

Hackaday does not discuss the legal side. Borland's products passed through several owners over the years, and reconstructing source from copyrighted binaries raises questions about how it may be shared and used.

## Why it matters

Old development tools are part of software history, and many classic DOS programs were built with them. A rebuilt, readable source makes it possible to study how a 1991 compiler handled C++ and to keep the toolchain working on modern systems. It also shows how AI-assisted reverse engineering is starting to be used for software preservation, with byte-exact output as a check that the result is right.

Also reported by [borland-reborn on GitHub](https://github.com/abedegno/borland-reborn).

Source: [Hackaday](https://hackaday.com/2026/11/13/borland-c-2-0-compiler-source-reconstructed/), 13 November 2026
