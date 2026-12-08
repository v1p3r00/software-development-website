---
title: "Android NDK r31 will run on ARM64 Linux machines"
description: "Developers will no longer need an x86_64 Linux host to build native Android code."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Volunteer repairing a computer at a Linux Day event"
coverCredit: "Photo: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-news, linux, dev, mobile]
date: 2026-12-06 15:45
---

Google's Android NDK, the toolkit for building native C and C++ code for Android apps, will run on ARM64 Linux machines for the first time. NDK r31 Beta 1 (version 31.0.16996043) is available for Windows, macOS, x86_64 Linux and now ARM64 Linux, Phoronix reported on 6 December. Until now, developers needed an x86_64 Linux host to build native Android code on Linux.

## A long-requested feature

Developers working on ARM64 servers such as AWS Graviton, and on Apple Silicon machines running Linux, had asked for this for years. In 2022 Google said it had "no plans" to offer it. The new host package contains toolchains, sysroots and other tools that run natively on ARM64 Linux. To make that possible, Google dropped shaderc and yasm from the NDK.

During the beta, the ARM64 Linux host is treated as an early alpha. It will become official with the stable r31 release. Google engineer Sharjeel Khan asked developers to report problems as new GitHub issues and choose "Linux (arm64)" as the host OS. According to Computing.net, early testers have already reported missing libraries, leftover x86_64 components and problems on kernels that use 16 KB memory pages. The ARM64 download is about 687 MB, against 791 MB for x86_64 Linux.

## Safer defaults

R31 also tightens security. ndk-build and the CMake toolchain file now default to FORTIFY_SOURCE=3 instead of 2, which adds more checks against buffer overflows. The toolchain's own runtimes are built with the same level and with stack protection. Pointer Authentication and Branch Target Identification, two ARM hardware features that make code-reuse attacks harder, are turned on by default for Android targets.

## Other changes

The toolchain moves to LLVM clang-r614150. Support for Android 5 Lollipop (API levels 21 and 22) has been dropped, so Android 6 Marshmallow is the new minimum. The old cpufeatures and ndk_helper libraries are gone, and Google points developers to cpu_features instead. A linking error with std::jthread and C++20 modules has been fixed.

NDK r30, released on 8 September, remains the current stable version. Google has also said that r32 will require glibc 2.27 on all Linux hosts. The beta is available from the [NDK releases page on GitHub](https://github.com/android/ndk/releases).

Also reported by [Computing.net](https://computing.net/android-ndk-r31-beta-tightens-security-defaults-as-linux-arm64-hosts-arrive/).

Source: [Phoronix](https://www.phoronix.com/news/Android-NDK-ARM64-Linux-Host), 6 December 2026
