---
title: "Linux kernel turns down a driver for sharing one Nvidia GPU between virtual machines"
description: "Nvidia engineer Alexandre Courbot gave the VGSP proposal a firm and final no, saying the code belongs in user space. A Rust prototype shows another route."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Stickers and pins about Linux and free software on a table"
coverCredit: "Photo: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-news, linux, nvidia, virtualization]
date: 2026-12-27 07:03
image: /articles/nvidia-vgpu-driver-rejected-linux/share.jpg
---

A proposed Linux driver that would let several virtual machines share one Nvidia graphics card has been rejected for the mainline kernel. Nvidia engineer Alexandre Courbot answered the proposal with a "firm and final NACK", Phoronix reported on December 24. NACK is the term kernel developers use for a formal refusal.

The proposal came from Arthur Rasmusson and was sent as an RFC, a request for comments that developers use to collect opinions before asking for code to be merged.

## What the driver would have done

The driver is called VGSP. It was meant to let multiple Linux and Windows guests running on KVM, the virtualization system built into Linux, use the same physical Nvidia card. It covered the Turing generation and everything newer.

The guests would not need special software. They would run Nvidia's normal drivers without any changes. The host would imitate the interface those drivers expect from the GSP, a small processor on modern Nvidia cards that takes care of much of the management work.

The code is connected to Open-IOV, a project that published a 1.0 pre-release earlier in December. It aims to make GPU sharing possible without Nvidia's own vGPU software, which is licensed separately.

## Why it was refused

Courbot's objection concerns the place of the code. In this view, the emulation belongs in user space, where ordinary programs run, and not in the kernel.

The difference has practical effects. A fault in kernel code can bring down the entire machine, and anything accepted into the kernel has to be maintained for years. A program in user space can be updated and restarted separately.

Courbot works for Nvidia, the company that sells the licensed alternative. That is useful context, but the reason reported by Phoronix is a technical one, and the article mentions no licensing argument.

## The alternative already exists as a prototype

The discussion also brought up a different approach. A prototype called Caraxes, written in Rust with help from AI coding tools, uses the vfio-user-rs library to do the work outside the kernel. It is an early experiment, and Phoronix does not present it as a finished replacement.

## What comes next

The refusal applies to the mainline kernel. Open source code can still be developed and offered separately, as Open-IOV has been so far. Users then have to build and update the kernel modules themselves, and a new kernel version may break them.

## Why it matters for your business

If you hoped that GPU sharing on ordinary Nvidia cards would soon arrive with a standard Linux distribution, do not plan around it. The in-kernel route is closed for now, and the user space route is at an early stage.

For production systems, the supported choices remain Nvidia's licensed vGPU software or assigning a whole card to one virtual machine. The open projects are suitable for a lab, where a crash does no harm. Before any wider use, check the stability, the separation between guests and the license terms of Nvidia's drivers.

Sources: [Phoronix](https://www.phoronix.com/news/Mediated-vGPU-Driver-No), [Phoronix (Open-IOV)](https://www.phoronix.com/news/Open-IOV-1.0-Pre-Release)
