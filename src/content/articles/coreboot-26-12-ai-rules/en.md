---
title: "coreboot 26.12 supports new AMD EPYC boards and bans AI credits in commit messages"
description: "The open-source firmware adds 33 boards and systems. Contributors no longer label AI-written code, and the person who signs off is responsible for the change."
cover: "/images/library/lib-hw-motherboard/cover.webp"
coverAlt: "Close-up of a computer motherboard"
coverCredit: "Photo: Lenharth Systems / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Computer_Motherboard_Closeup.jpg"
tags: [it-news, linux, firmware]
date: 2026-12-26 07:08
image: /articles/coreboot-26-12-ai-rules/share.jpg
---

The coreboot project released version 26.12 of its open-source firmware on December 24. It runs on more AMD EPYC server boards, supports Ampere Altra server processors for the first time, and changes the rules for contributions written with the help of AI.

Firmware is the first software that runs when a computer is switched on. It prepares the memory and other hardware, then starts the operating system. coreboot is an open alternative to the closed BIOS or UEFI firmware that most manufacturers supply.

## New rules for AI

The project says it "refined its policy for Artificial Intelligence (AI)-assisted contributions". Three things change:

- Commit messages may not contain lines that credit or name an AI tool, agent, model or vendor. An automatic check now flags them.
- The earlier requirement to mark such commits with the label `AI-generated` is gone. The author who signs off is responsible for the commit.
- An AI agent may answer individual review comments with "Done" or "Ack", but only after the developer has confirmed each one. All other replies to human reviewers must be written by humans.

The project plans to keep discussing the use of AI, so the rules may change again.

## Servers: EPYC and Ampere

Support for AMD's EPYC Turin processors now includes systems with more than one processor socket. The retail board ASRock Rack TURIND8UD can run coreboot, and so can two AMD reference boards, the single-socket Purico and the two-socket Titanite.

Ampere Altra and Altra Max are ARM server processors, and the first supported board is the ADLINK Alva. These chips are not new. Phoronix notes that they first shipped six years ago. A working image also needs Ampere's own firmware component, board settings and a trusted signing key. Without them the build warns that the image will not boot.

## Laptops and older computers

Phoronix counts 33 newly supported boards and systems. The list includes the Framework Laptop 13 with 11th and 12th generation Intel processors, the Star Labs StarBook Mk VIII, several Google Chromebook boards, and older machines such as the Lenovo ThinkPad T61 and T560 and the Dell Precision M4800.

There are fixes for Windows as well, for example in how some boards handle signals from the embedded controller. On security, the developers continued to check code that processes external data, including about fifteen fixes in one tool. On thirteen Intel chip families the computer now stops booting if an important step of processor setup fails.

## The project in numbers

Between versions 26.09 and 26.12, 116 authors made 1,137 commits, and 28 of them were new to the project. In all of 2026 there were more than 4,000 commits from over 200 people. The next version, 27.03, is planned for mid-March 2027.

## Why it matters for your business

If you buy servers or laptops with open firmware, check that your exact model is on the list. Replacing firmware yourself can leave a computer unable to start, so do not try it on a machine you need for work without a backup and a way to restore the original.

The AI rules are useful for software teams too. The principle is simple: whoever submits the code answers for it, no matter which tool helped to write it. If your company has no written rule on this yet, coreboot's version is a short example to start from.

Sources: [coreboot](https://blogs.coreboot.org/blog/2026/12/24/announcing-coreboot-26-12/), [Phoronix](https://www.phoronix.com/news/Coreboot-26.12-Released)
