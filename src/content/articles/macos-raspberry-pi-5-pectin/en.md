---
title: "Pectin puts macOS 27.2.1 on a Raspberry Pi 5 with a single command"
description: "The free tool needs a Mac to prepare the image. Sound, 2D graphics and networking work, but Apple Pay and the Neural Engine are among the gaps."
cover: "/images/library/lib-maker-raspberry-2/cover.webp"
coverAlt: "Raspberry Pi board seen from above"
coverCredit: "Photo: Lucasbosch / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_B%2B_top.jpg"
tags: [it-news, maker, raspberry-pi]
date: 2026-12-25 07:27
image: /articles/macos-raspberry-pi-5-pectin/share.jpg
---

A free tool called Pectin installs macOS 27.2.1 on a Raspberry Pi 5 with one command. Notebookcheck tried it and reported on 24 December that the single-board computer reached the macOS desktop, although the first start took 13 minutes on a model with 8 GB of memory.

## What you need

The simple command hides some requirements. A real Mac has to prepare the installation image, and it needs about 100 GB of free storage for the job. The system then goes onto an SD card, a USB drive or an NVMe SSD of at least 32 GB.

Besides the Raspberry Pi 5, the tool supports the Raspberry Pi 500+ and the Compute Module 5 on its official IO board. macOS also ran on a Compute Module 5 with only 4 GB of memory.

Pectin builds on ProjectMalum, a related project that runs macOS on the Pi 5 without a virtual machine. It translates kernel calls and adds drivers for Pi hardware that macOS does not know.

## What works and what does not

The basics work, including sound, 2D graphics and networking. In one demo the board drove a 4K screen at 60 Hz and a 1440p screen at 144 Hz, while Xcode debugged a SwiftUI app on an emulated iPhone 18 Pro Max.

That demo used an overclocked Pi, according to developer and blogger Jeff Geerling, who worked with the maintainers of both projects on Xcode and iPhone simulator support.

Notebookcheck lists these as partly working or missing:

- the Neural Engine used by AI apps
- apps that need the Secure Enclave, including Apple Pay
- some features of Metal, Apple's graphics interface
- parts of Safari

Geerling adds that Apple TV, Messages and Apple Music do not work yet, that apps start slowly and that Apple does not support any of this. System Integrity Protection, a core macOS security feature, has to be switched off.

## Price against a real Mac

A Raspberry Pi 5 costs about 200 dollars in the kit Notebookcheck links to. The MacBook Neo, one of Apple's cheapest computers, has a list price of 699 dollars and was on sale for 629 dollars. The gap is smaller than it looks, because the Pi still needs a screen, a keyboard and storage, and you need access to a Mac for the installation.

## What it means for you

This is a project for hobbyists. It can be a fun way to see how far a small Arm board can go, and Geerling sees a possible use in isolated macOS test machines for software builds. Do not keep important data on it, because a key protection is disabled and there is no vendor support. Notebookcheck's conclusion is that anyone who needs full compatibility for work still needs a real Mac.

The same groundwork also runs on much larger hardware, as our article on the [Arm Hackintosh with AMD graphics](/articles/arm-hackintosh-amd-metal-driver/) shows.

Sources: [Notebookcheck](https://www.notebookcheck.net/Pectin-runs-macOS-27-2-1-on-200-Raspberry-Pi-5-with-one-command.1487747.0.html), [Jeff Geerling](https://www.jeffgeerling.com/blog/2026/thelio-astra-hackintosh-with-amd-gpu/)
