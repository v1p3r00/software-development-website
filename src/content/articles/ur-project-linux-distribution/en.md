---
title: "The Ur Project makes some Linux packages up to 54% faster with tuned builds"
description: "The new distribution from a former Clear Linux architect trains its programs on typical work before the final build. The first tests cover three packages."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, open-source]
date: 2026-12-30 07:20
image: /articles/ur-project-linux-distribution/share.jpg
---

The Ur Project, a new Linux distribution effort led by former Intel engineer Auke Kok, has published its first results from a build method that makes programs faster. In a blog post on Christmas Day, the project reported gains of 5% to 54% for three packages. Phoronix wrote about it on December 29, 2026.

Kok was one of the architects of Clear Linux, Intel's distribution known for its speed. The general-purpose operating system built within the Ur Project is called Sandcastle.

## What was measured

The comparison is between the project's normal builds and the best combination of optimizations for each program:

- `jq`, a tool for processing JSON data: 28% to 54% faster
- `lua`, a small programming language: 11% to 25% faster
- `sqlite3`, a widely used database: 5% to 11% faster

The author calls the tests "mostly quick and dirty". They come from the project itself, and the 54% is the best single result. It does not mean that a whole computer becomes that much faster.

## How the method works

Most distributions build programs with a middle optimization level called `-O2`. The Ur Project adds three things. The first is the stronger `-O3` level. The second is link-time optimization, or LTO, which looks at the whole program at once instead of file by file.

The third is profile-guided optimization, PGO. The program is first built with measuring points and given typical work to do. The compiler then uses the recorded profile to speed up the parts that are used most.

Good training is essential. When SQLite was trained with its own test suite, analytical queries became 4% slower. A realistic workload only ten lines long made them 6% to 7% faster.

## Why it is hard for a whole distribution

A distribution contains many packages, and every one of them needs its own training task. The project also wants reproducible builds, meaning that anyone can build the same file again and compare it. Profiles differ from run to run, so they cannot simply be created during the build.

The Ur Project therefore saves the profile first and treats it as a signed part of the source code. Three machines train each profile. If one of them disagrees with the other two, the build stops until a person checks it. The test programs with measuring points are signed with a separate key, so they cannot be installed by mistake.

There is a cost. Every update of such a package must wait for new training, which takes minutes, and this also applies to security fixes.

## What comes next

The author expects gains of well over ten percent from the method in general, but says that this has not been proven yet. More packages are to be trained overnight on the project's own machines, which may take weeks.

## What it means for you

This is an experiment worth following, not a reason to change your system now. Clear Linux itself is a warning, because Intel ended it in 2025 without a transition period.

If you run your own software on servers, the same tools are available to you. GCC supports both PGO and LTO. Start with one program that uses a lot of processor time, train it with real tasks, and measure before and after.

Source: [The Ur Project](https://ur.foo-projects.org/posts/pgo/), [Phoronix](https://www.phoronix.com/news/Ur-Project-PGO-LTO)
