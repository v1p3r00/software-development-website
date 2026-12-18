---
title: "Bcachefs 1.40 is now 100% Rust, and first benchmarks show faster random reads but slower writes"
description: "Phoronix tested the fully Rust-based Bcachefs 1.40.1 against 1.39.7: 4K random reads improved, random writes regressed sharply, compile times held."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, open-source, filesystems, rust]
date: 2026-12-18 07:03
image: /articles/bcachefs-1-40-rust-benchmarks/share.jpg
---

Bcachefs 1.40, released in mid-December 2026, is the first version of the copy-on-write Linux filesystem that is written entirely in Rust. According to Phoronix, the project states that "no C remains in the codebase." In a benchmark review published on December 16, Phoronix compared the new Bcachefs 1.40.1 with the previous 1.39.7 point release and found a mixed picture: random reads got faster, while random writes and several other workloads got slower.

## From C to Rust

Bcachefs started out as a C filesystem. Its developers have been moving code to Rust over time, and with 1.40 that conversion is finished. Rust's main selling point in systems code is memory safety: the compiler rules out whole classes of bugs, such as use-after-free and buffer overflows, that are common in C. For a filesystem, where a bug can mean data loss, that is an important argument. The open question with any rewrite of this scale is whether performance holds up, which is what Phoronix set out to check.

Bcachefs is currently distributed as an out-of-tree filesystem update, outside the mainline Linux kernel. For the test, Phoronix used the Debian packages from bcachefs.org.

## How the test was run

Each release was freshly formatted with its matching bcachefs-tools version and mounted with default options. The hardware was a Framework Desktop with an AMD Ryzen AI Max+ 395 (Strix Halo) processor and a 2 TB WD_BLACK SN7100 NVMe SSD. Phoronix did not publish percentage differences in the text, so the results below describe which version came out ahead.

## Where 1.40 is faster

The clearest gain is in 4K random reads through IO_uring without direct I/O, where 1.40.1 led at both 1 and 16 jobs. In code compilation, 1.40.1 was also ahead in the Godot, Linux kernel (defconfig and allmodconfig) and LLVM builds. Phoronix concluded, however, that there was no real difference in compile speed overall.

## Where 1.40 is slower

Random writes are the weak spot. In all four FIO 4K random write tests, with and without direct I/O and at 1 and 16 jobs, 1.39.7 was faster. Phoronix describes 4K random write performance in 1.40 as "falling off a cliff." In the SQLite database test at 2, 8 and 16 threads, the new release was "slightly behind." With direct I/O on, 1.39.7 also won the single-job random read test.

Sequential reads were "largely stable," though 1.39.7 came out on top in all four charts. Sequential writes were mixed: 1.40.1 won both tests without direct I/O, while 1.39.7 won with direct I/O at one job. In the Gem5 build, 1.39.7 was about ten seconds faster, the only numeric gap Phoronix spelled out.

## Why it matters for your business

- Teams that run Bcachefs on servers with write-heavy workloads, such as databases or logging, should test 1.40 before upgrading. The random write regression is large enough to matter.
- Read-heavy and build workloads look safe to upgrade on these results.
- A full Rust codebase may reduce memory-safety bugs over time, which is a reason to follow the project even if this release is not the one to deploy right away.
- Bcachefs remains outside the mainline kernel, so it brings extra maintenance work compared with ext4, XFS or Btrfs.

## What comes next

Phoronix says a separate article will compare Bcachefs 1.40 against other Linux filesystems. Later 1.40.x point releases will show whether the random write regression can be fixed quickly now that the code is all in Rust.

Source: [Phoronix](https://www.phoronix.com/review/bcachefs-140)
