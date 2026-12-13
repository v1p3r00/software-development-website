---
title: "Linus Torvalds proposes a 1 kB limit on file and directory names in the Linux VFS"
description: "After FUSE fixes for very long directory entries, Linus Torvalds suggested the kernel's VFS layer should reject path components longer than 1 kB."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, kernel, filesystems]
date: 2026-12-13 07:41
image: /articles/torvalds-file-name-length-limit/share.jpg
---

Linus Torvalds has called for the Linux kernel to enforce a hard limit on how long a single file or directory name can be. The proposal came on the Linux kernel mailing list on Friday, 11 December, while Torvalds was pulling a set of FUSE fixes for Linux 7.4. He suggested that the kernel's virtual file system (VFS) layer should reject any path component longer than 1 kB, counting the terminating zero byte.

## What triggered the discussion

The FUSE fixes merged that day dealt with directory listings that contain very long file names. FUSE lets file systems run in user space, and the fixes addressed how the kernel handles such entries. Phoronix, which reported the exchange, notes that names of this length are unlikely to show up in practice.

Torvalds did not argue against the fixes themselves, and he confirmed that he pulled them. His point was that the kernel should not accept such names in the first place. "Side note: I think we should not accept insane path components like this at all," he wrote. "Let's start enforcing a real limit instead of doing things like this."

He added: "There is no upside in being silly and accepting garbage that isn't realistic."

## Why 1 kB and not 255 bytes

Linux already defines `NAME_MAX` as 255 bytes in the `linux/limits.h` header. That constant describes the maximum length of one file name or directory component. According to Phoronix, the VFS layer typically does not enforce it, although userspace programs often reject longer names because of it. Individual file systems can therefore end up handling names well beyond that size.

Torvalds' proposed number comes from Windows. Windows allows names of up to 255 characters in UCS-2 encoding. When those characters are converted to UTF-8, a single name can grow to about 765 bytes. A cap at the VFS level needs to stay above that so that names coming from Windows file systems still work on Linux.

"Put another way: I think we at the VFS layer should limit path components to that," Torvalds wrote. "And because 765 bytes is such an odd limit, let's just make it be 1kB with the terminating zero byte."

## What happens next

The proposal is so far only a mailing list suggestion. No patch has been merged, and Phoronix says it remains to be seen whether such a change will be ready for the Linux 7.5 merge window, which opens after the Linux 7.4 release.

If it lands, a limit at the VFS level would apply across all file systems, including FUSE, network file systems and drivers for foreign formats. That would give kernel code one fixed upper bound for name lengths instead of relying on each file system to behave.

## What it means for you

For almost all users and developers, nothing changes. File names longer than 1 kB are extremely rare, and many tools already refuse anything above 255 bytes. Teams that build FUSE file systems, archive tools or sync software that may meet unusual names from other systems should follow the discussion, since a future kernel could return an error where it used to accept such a name.

Source: [Phoronix](https://www.phoronix.com/news/Torvalds-File-Length-Limit)
