---
title: "Ghostty terminal lands in the Ubuntu repos"
description: "Ubuntu 26.04 users can install the GPU-accelerated terminal with apt."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, open-source, developer-tools]
date: 2026-04-10 18:45
---

Ghostty, the fast open source terminal emulator created by Mitchell Hashimoto, is now packaged in the official Ubuntu 26.04 LTS repositories. It is the first time the app has been available directly from Ubuntu's archive. OMG! Ubuntu reported the news on 10 April 2026.

## How to install it

On Ubuntu 26.04 LTS, Ghostty can be installed with `sudo apt install ghostty` or found in the App Center. The packaged version is Ghostty 1.3.0, in the universe section of the archive. It is not the latest release.

Because universe is maintained by the community, Canonical does not promise ongoing updates for Ghostty. Ubuntu Pro subscribers do get security coverage for universe packages. Until now, Ubuntu users had to install Ghostty from a community PPA, separate Deb packages or a Snap.

## What Ghostty is

Ghostty describes itself as "a fast, open-source terminal emulator for macOS and Linux." Hashimoto, a co-founder of HashiCorp, launched it in December 2024, and it now has millions of users according to OMG! Ubuntu. It is written in Zig.

Unlike many cross-platform terminals, Ghostty uses each platform's native interface. On macOS it is built with Swift and the system APIs, and on Linux it uses GTK4 and libadwaita and works on Wayland. Its website says it combines "platform-native UI and GPU acceleration."

Features include windows, tabs, splits, profiles, colour themes, font ligatures, correct handling of complex emoji through grapheme clustering and support for the Kitty graphics protocol, which lets command-line tools show images in the terminal. Configuration is done in a plain text file.

## Things to keep in mind

GPU-accelerated rendering makes Ghostty fast on modern hardware, but it can be a limit on low-end machines or in virtual machines without good graphics support. Ubuntu 26.04 LTS also keeps Ptyxis as its default terminal, so Ghostty is an optional extra rather than a replacement.

## Why it matters

Being in the official repositories makes Ghostty easier to install and trust for Ubuntu users, and it signals how quickly the terminal has gained a following since its public launch less than two years ago.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/04/ghostty-terminal-ubuntu-26-04-apt-install), 10 April 2026
