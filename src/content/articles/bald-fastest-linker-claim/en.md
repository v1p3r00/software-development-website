---
title: "New open-source linker Bald claims to be the fastest"
description: "It competes with Mold, Wild, GNU ld and LLVM's LLD."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Volunteer repairing a computer at a Linux Day event"
coverCredit: "Photo: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-news, linux, dev, open-source]
date: 2026-12-05 01:45
---

Bald is a new open-source linker that its author, Kevin Heavey, calls "the world's fastest linker." It was announced on 4 December 2026 in a blog post and released on GitHub under the MIT license. Phoronix reported on it the same day.

## What a linker does

A linker is the last step in building a program. It takes the object files produced by the compiler and combines them into a single executable or library. For large projects such as web browsers or game engines, linking can take many seconds or even minutes, and it has to be repeated after every change. That makes linker speed matter for developers waiting on builds. In recent years, faster linkers such as mold, LLVM's LLD and Wild have competed for that time.

## The claims

Heavey published cold link benchmarks, meaning full links without reuse of earlier work. According to the announcement:

- on Linux (ELF), Bald is 1.56 times faster than mold across seven application links
- on macOS (Mach-O), it is 1.62 times faster than Apple's own linker and 2.52 times faster than ld64.lld across 14 links
- on Windows (PE/COFF), it is 1.3 times faster than RAD's linker and 1.8 times faster than LLD across six applications
- for WebAssembly, it is 4.84 times faster than LLD and 1.72 times faster than Wild at eight threads

"Bald beats the competition on every workload benchmarked so far," Heavey wrote, while noting that the headline numbers hide variation between workloads.

## Incremental linking

The second part of Bald's pitch is incremental linking, which reuses work from earlier links so that a small code change does not require a full relink. "Most linkers don't offer this, because it is difficult," Heavey wrote. Bald offers it on top of its faster full links. Heavey is asking users to report cases where incremental linking ends up slower.

## Caveats

Heavey describes not being a linker expert, and FOSSWire noted that Bald was developed partly with AI assistance. The benchmarks come from the project itself and cover a limited set of workloads so far. Heavey also warned that linkers in general can have "rare but serious bugs." Independent benchmarks and testing on large real-world projects will show whether the speed claims hold and whether the output is reliable enough for production builds.

The code is on [GitHub](https://github.com/kevinheavey/bald).

Also reported by [Kevin Heavey's blog](https://heavey.dev/2026/12/04/bald/).

Source: [Phoronix](https://www.phoronix.com/news/Bald-Linker), 4 December 2026
