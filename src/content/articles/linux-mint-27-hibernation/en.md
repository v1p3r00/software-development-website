---
title: "Linux Mint 27 brings hibernation back to laptops"
description: "A new Sleep Modes page in System Administration lets users turn it on."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, distros]
date: 2026-11-03 02:15
---

Linux Mint 27, due in December, will let laptop users turn on hibernation again. A new Sleep Modes page in the System Administration tool makes it simple to enable and configure. "We're bringing it back," the Linux Mint team wrote in its announcement, which Joey Sneddon covered for OMG! Ubuntu on 3 November 2026.

## Why hibernation matters

Current Mint versions suspend the computer when the lid of a laptop is closed. Suspend is fast, but the machine still uses some power to keep the session in memory. If the battery runs out while the laptop is suspended, the open session is lost. The Mint team describes that outcome as "worse than a normal shutdown," because unsaved work disappears without warning.

Hibernation works differently. The system writes the whole session to disk and then switches off. When the computer starts again, the session is restored exactly as it was. Battery drain while hibernated is much lower than in suspend, though not zero.

## The trade-offs

Hibernation has costs. Entering it takes longer than suspending, and resuming is slower too. It also needs a large swap space on disk to hold the contents of memory.

To balance these, the new page offers combined modes:

- **Hybrid Sleep** suspends the machine and saves the session to disk at the same time. If the battery dies, the session can be restored from disk.
- **Suspend-then-Hibernate** suspends first, then switches to hibernation once the battery reaches a critically low level.

Plain suspend remains available for users who prefer it.

## Why it disappeared

Mint is based on Ubuntu, and according to the Mint team, Ubuntu removed hibernation from its list of available sleep modes, so it vanished from Mint as well. OMG! Ubuntu adds that hibernation is off by default in Ubuntu and is usually blocked when Secure Boot is enabled, because a stored memory image could be tampered with while the machine is off. The Mint announcement does not say how its new page deals with Secure Boot, so users with Secure Boot on should check how the feature behaves on their hardware once the release is out.

## What it means

For many laptop users, especially those who close the lid and leave the machine for days, hibernation and suspend-then-hibernate are a practical safety net against lost work. Mint's approach of putting the options behind a clear settings page, instead of configuration files, fits the distribution's focus on users who do not want to use the terminal for everyday tasks.

Also reported by [Linux Mint blog](https://blog.linuxmint.com/?p=5093).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/linux-mint-hibernation-sleep-mode), 3 November 2026
