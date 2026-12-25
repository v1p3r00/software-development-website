---
title: "GNU Coreutils 9.13 makes counting characters up to 14 times faster and fixes security bugs"
description: "The release speeds up wc, cut and tee, fixes roughly a hundred bugs and stops shipping gzip archives. It contains 450 commits from 25 people."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, open-source, linux]
date: 2026-12-25 07:03
image: /articles/gnu-coreutils-9-13/share.jpg
---

A new version of the basic command-line tools found on most Linux systems is out. GNU Coreutils 9.13 was released on December 23 with faster text processing and a long list of bug and security fixes. Maintainer Pádraig Brady announced it on the GNU mailing list.

Coreutils is the package behind everyday commands such as `cat`, `cp`, `mv` and `sort`. Scripts, servers and containers call these tools constantly, so even small changes reach a lot of systems. The new version took 14 weeks and includes 450 commits by 25 people.

## Which commands got faster

According to the announcement:

- `wc -m`, which counts characters, is 14 times faster with ASCII text and 7 times faster with UTF-8
- `cut -c` is 10 times faster with UTF-8 text
- `tee` has up to 1.6 times higher throughput
- `basenc --base58` is 20 times faster when built without the libgmp library
- `cat` avoids large kernel memory allocations for small files

These gains apply to the listed options and will be felt mostly when processing large text files.

## Security and reliability fixes

The release notes list roughly a hundred fixes. Several concern security:

- `chroot --userspec` could assign the groups of an unrelated user or read memory that had already been freed.
- `sort --compress-program` could run a program from the current directory if the PATH variable was not set. It no longer does.
- Race conditions were fixed in `install`, `mktemp`, `shred`, `ln` and other tools.

The combined single-file version of the tools also closes a gap that let an authenticated caller pass arguments to a login shell. Everyday faults were corrected as well, such as endless loops in `seq` and miscounted multi-byte characters in `wc`.

## New options and changed behavior

The `timeout` command gains a quiet mode, `-q`. With `env` and `printenv`, users can choose how values are quoted through `--quoting-style`. The `cp -i` and `mv -i` commands no longer report failure when the user declines to overwrite a file, which may matter to scripts that check the exit status.

Anyone who downloads the source code will notice another change. Archives in gzip format are no longer published. The project now offers `.tar.xz` and `.tar.zst` files.

## Why it matters for your business

Most companies do not install Coreutils by hand. The new version will arrive through Linux distributions, and timing depends on each of them. Install regular system updates and there is nothing else to do.

If your team maintains its own container images or build scripts, check two things before the upgrade. Scripts that download the `.tar.gz` source archive will stop working for this version, and scripts that rely on the exit status of `cp -i` or `mv -i` should be tested again.

Sources: [Phoronix](https://www.phoronix.com/news/GNU-Coreutils-9.13), [GNU](https://lists.gnu.org/archive/html/info-gnu/2026-12/msg00009.html)
