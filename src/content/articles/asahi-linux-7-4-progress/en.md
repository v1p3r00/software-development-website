---
title: "Asahi Linux ends 2026 with virtual machines on M3 Macs and first M5 patches"
description: "The year-end report covers faster virtual machines on M3, better palm rejection, 192 kHz headset audio and a new driver that takes video work off the GPU."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, apple]
date: 2026-12-28 07:31
image: /articles/asahi-linux-7-4-progress/share.jpg
---

The Asahi Linux project, which brings Linux to Apple's own processors, published its last progress report of the year on December 27. The main news is that virtual machines can now use hardware acceleration on Macs with an M3 chip. The first patches for the M5 have also been submitted to the main Linux kernel.

The report, written by James Calligeros, was timed around the Linux 7.4 kernel.

## Virtual machines on the M3

KVM is the part of Linux that runs virtual machines at close to full speed. On Apple chips it needs special care, because the interrupt controller and the performance counters do not fully follow the Arm specification. Michael Reeves submitted workarounds for the M3. They are already in Asahi's own kernel. Phoronix writes that they cover all devices in the M3 family.

For developers this is a practical step. Containers, test systems and Android emulators often depend on virtual machines, and without hardware help they are too slow for daily work.

## M5 is only at the start

Another contributor, Yureka, submitted the first hardware descriptions for the M5. With these, Linux starts and can show text on the screen. Phoronix sums it up as "enough to boot to penguins in a framebuffer". That is far from a usable laptop, so nobody should buy an M5 Mac for Linux yet.

Patches for the video decoder, the audio driver and USB on the M3 are still under discussion on the kernel mailing list.

## Sound and video

Speakers can now play audio at up to 96 kHz and headsets at up to 192 kHz. The change uncovered a problem on some M1 machines. At 96 kHz, the program that protects the speakers from damage crashed. The cause was an error in the driver of the TAS2770 amplifier chip. The fix is part of Linux 7.4 and has been in Asahi's kernel since version 7.3.7.

There is also progress on video playback. Apple's decoder block only unpacks the picture. Scaling, rotation and colour conversion belong to a separate block called MSR. A contributor named Sofus wrote a driver for it. It is already connected to the VA-API layer that video players use, so the graphics unit has less to do.

## A better trackpad

Yicong Hui worked on the trackpad. The driver now reports contact with the palm, so resting your hand while typing should cause fewer unwanted movements. It also filters out touches that are not deliberate clicks. The vibration motor behind Apple's simulated click, the Taptic Engine, has its own driver too. Adjustable click strength will be possible once the libinput library supports it.

## What the project did in 2026

The report lists the main results of the year:

- support for the M3 and hardware video decoding
- experimental DisplayPort and Thunderbolt
- 120 Hz on MacBook Pro screens
- light sensor support, better speakers and microphones, longer battery life
- experiments with variable refresh rate and HDR

Project members are also attending the 40C3 hacker congress. Lukas Radermacher is giving a talk there on running Apple's SPTM protection layer in a virtual machine. Donations through OpenCollective and GitHub Sponsors pay for test hardware.

We wrote about [Aurora Silicon](/en/articles/aurora-silicon-linux-apple-m6/) on December 24. That is a separate project.

## What it means for you

If you already run Asahi on an M1 or M2, install the normal system updates and you will receive the audio and trackpad fixes as they reach your distribution. If you own an M3, virtual machines are a good reason to look again, but check the project's list of supported features for your exact model first. External displays and Thunderbolt are still marked experimental, which matters if you work at a desk with a dock.

Sources: [Asahi Linux](https://asahilinux.org/2026/12/progress-report-7-4/), [Phoronix](https://www.phoronix.com/news/Asahi-Linux-EOY2026)
