---
title: "ReactOS ends 2026 with a change that should help it start on modern PCs"
description: "The open-source Windows alternative merged 66 commits that manage hardware resources. USB 3.0 and an NTFS driver also arrived during the year."
cover: "/images/library/lib-hw-motherboard-2/cover.webp"
coverAlt: "Motherboard with its components"
coverCredit: "Photo: Kurt Kaiser / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Computer_motherboard_2.jpg"
tags: [it-news, open-source, windows]
date: 2026-12-31 07:12
image: /articles/reactos-2026-modern-hardware/share.jpg
---

ReactOS, an open-source operating system that aims to run Windows programs and drivers, has closed 2026 with one of its last big code changes of the year. Phoronix reported on December 29, 2026 that the project has merged support for so-called arbiters. The change should help the system start on modern hardware and solve many driver problems.

The work was "years in the making," according to Phoronix. It consists of 66 commits, as individual code changes are called, and touches large parts of the system.

## What an arbiter does

Every device in a computer needs resources, such as memory ranges and interrupt lines. An interrupt is the signal a network card or keyboard uses to tell the processor that it needs attention. Two devices must not be given the same resource by mistake.

An arbiter is the part of the system that hands out these resources and settles conflicts. ReactOS can now manage and assign the resources of real hardware this way. The support was added to the hardware abstraction layer, known as the HAL, which sits between the system and the machine.

## Why it matters for newer computers

The practical gain is in 64-bit computers with several processor cores. They use a component called APIC to distribute interrupts among the cores. With the change, the matching ReactOS versions can start on real 64-bit multi-core machines, Phoronix writes.

Being able to start does not make the system ready for everyday use. Phoronix expects the change to help with booting and drivers, and it gives no list of computers that now work.

## A productive year

Phoronix calls 2026 a successful year for the project and lists several steps:

- progress in using more than one processor core
- a first set of USB 3.0 drivers
- installing on and running from an NTFS drive with the project's own driver
- a large update of the DirectX components needed by games
- more working programs and games, including Half-Life 2

The USB 3.0 code arrived in early November. The developer behind it called it "quite stable" and said they had used it every day on Windows 11 for some time. A further step is meant to prepare the way for USB4. The support is still described as initial.

## What ReactOS is, and what it is not

ReactOS is a separate system that follows the way Windows works, so that existing programs and drivers can run without Microsoft's code. That sets it apart from Linux, which runs Windows programs through an added layer such as [Wine](/articles/wine-11-released/).

For this reason the developers must stay away from leaked Microsoft code. The topic came up again when the [source code of Windows 3.1 leaked](/articles/windows-3-1-source-code-leak/).

## What it means for you

ReactOS is worth a look if you are interested in how operating systems work, or if you want to help test one. The sensible place for it is a virtual machine or an old computer without important data.

- **Do not replace Windows with it.** The project is still working on basics such as USB 3.0 and multi-core support.
- **For an old program or machine,** try a virtual machine with ReactOS as an experiment, and keep the original system until you know that everything works.
- **If you want to leave Windows,** a common Linux distribution is the more mature choice.

Phoronix looks forward to new milestones in 2027. The first test of the change will be whether users report that ReactOS starts on computers where it failed before.

Source: [Phoronix](https://www.phoronix.com/news/ReactOS-2026-Arbiter), [Phoronix on USB 3.0](https://www.phoronix.com/news/ReactOS-Initial-USB-3.0)
