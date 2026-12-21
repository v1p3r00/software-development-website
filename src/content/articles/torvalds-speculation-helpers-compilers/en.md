---
title: "Torvalds patches his new Spectre helpers days before Linux 7.4, blames compilers"
description: "A flaw found by Meta's Alexei Starovoitov led Linus Torvalds to add an explicit xor to the kernel's new speculation helpers. The fix is about nine lines."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, security, kernel]
date: 2026-12-21 07:12
image: /articles/torvalds-speculation-helpers-compilers/share.jpg
---

Linus Torvalds made a last-minute change to the Linux kernel's new speculation control helpers shortly before the planned release of Linux 7.4, Phoronix reported on Saturday, 19 December. The helpers, which Torvalds himself added the week before, turned out to be less hardened than intended. In his commit, he pointed at "incompetent compilers doing truly stupid things".

The helpers are meant to stop the CPU from speculatively running code down the wrong branch with attacker-influenced values, the class of problem known as Spectre variant 1. Torvalds introduced them earlier in December to give kernel developers a simpler way to write code that is safe against this kind of speculation. Other outlets reported at the time that a stream of automated, LLM-generated bug reports about possible Spectre gadgets was part of the motivation.

## What went wrong

The flaw was found by Alexei Starovoitov of Meta, one of the main developers of the kernel's BPF subsystem. According to Phoronix, passing NULL to one of the helpers could produce a speculative zero. In plain terms, when the compiler can see at compile time that an input is zero, it may optimise the code in a way that removes the data dependency the helper relies on, and the protection against speculation is lost.

Torvalds' fix forces the issue. When the compiler knows the input is zero at compile time, the helper now emits an explicit xor instruction, so the hardware still sees the dependency that blocks speculation. In the commit message, Torvalds says the change adds about nine lines of code and does not noticeably worsen code generation. In one clang build it even produced one fewer register spill in `net/socket.c`.

He also notes that arm64 should not need the fix. Even so, he criticises clang for handling inline assembly with multiple inputs poorly, even when the `rZ` constraint is used.

## A second fix and the release

Phoronix later updated its report: Torvalds merged another patch that fixes an additional issue in the same helper code. Both changes landed in the final days of the 7.4 cycle, a time when Torvalds usually accepts only small, clearly needed fixes. Linux 7.4 was expected on Sunday, 20 December, barring last-minute problems.

The episode is a reminder of how fragile Spectre defences can be. Code that looks safe in C can lose its protection once an optimising compiler decides a value is known, and such bugs are hard to spot without reading the generated machine code.

## Why it matters for your business

- Spectre v1 hardening in the kernel affects servers, cloud hosts and desktops alike. Plan to move to Linux 7.4 builds that include both late fixes, not an early release candidate.
- Teams that maintain their own kernel patches or out-of-tree modules should look at the new helpers, because they are likely to become the standard way to write speculation-safe code in the kernel.
- Security reviews that rely on reading source code alone can miss compiler-driven problems. For sensitive code, check the generated assembly as well.

Source: [Phoronix](https://www.phoronix.com/news/Torvalds-Fixes-Speculative-Help), [Phoronix on the original helpers](https://www.phoronix.com/news/Linux-ternary-nospec), [Torvalds' commit on git.kernel.org](https://git.kernel.org/pub/scm/linux/kernel/git/torvalds/linux.git/commit/?id=a7074f67f842e58e67310f62c9c6cf7f575798ec)
