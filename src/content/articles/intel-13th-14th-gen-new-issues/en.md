---
title: "Intel lists a Hyper-Threading erratum for 12th, 13th and 14th Gen CPUs with no fix"
description: "Intel's November specification updates describe a thread delay bug in Alder Lake, Raptor Lake and some Core Ultra chips. A BIOS mitigation may be possible."
cover: "/images/library/lib-hw-cpu-2/cover.webp"
coverAlt: "Processor module with its heat spreader"
coverCredit: "Photo: Thomas Schanz / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:HP-HP9000-PARISC-PA8000-CPU_005.jpg"
tags: [it-news, hardware, intel, cpu]
date: 2026-12-08 07:38
---

Intel has documented a new processor erratum that affects its 12th, 13th and 14th Gen Core desktop CPUs as well as several Core Ultra mobile chips. The entry, added to the company's November 2026 specification updates and first reported by the German site PC Games Hardware, describes a problem that can appear when Hyper-Threading is enabled. Intel lists it as "No Fix", although it says a BIOS mitigation may be possible.

Unlike the voltage problem that damaged some Raptor Lake processors in 2024, this one is not a chip-killing defect, as PC Gamer put it in its report on 7 December.

## What Intel wrote

The erratum is titled "Unexpected System Software Behavior on Systems With Intel Hyper-Threading Technology Enabled". According to Intel's description, "instruction execution may become delayed on one logical thread due to long latency instructions" and certain microarchitectural conditions on the other logical thread that shares the same physical core.

Hyper-Threading is Intel's name for simultaneous multithreading, where one physical core runs two threads at once. If one thread gets stuck behind slow instructions from its sibling, system software can behave in ways it does not expect, Wccftech explained.

Intel did not say which instructions trigger the problem, how often it happens or how long the delays can be. Notebookcheck noted that because of this, the real world impact is unclear.

## Which chips are affected

The erratum appears under different identifiers in each product family's documentation:

- ADL095 for Alder Lake (12th Gen Core)
- RPL081 for Raptor Lake and Raptor Lake Refresh (13th and 14th Gen Core), which also covers some Xeon server chips, according to PC Gamer
- MTL085 for Meteor Lake (Core Ultra 100 series)
- ARL080 for Arrow Lake-U (Core Ultra 200U series)

PC Gamer pointed out that the desktop Arrow Lake chips in the Core Ultra 200S series are not affected because they do not have Hyper-Threading at all. Intel dropped the feature from its newer Lion Cove performance cores, which are used in Lunar Lake and Arrow Lake, to focus on single-threaded performance, Wccftech wrote.

## No fix, but firmware may help

Intel's "No Fix" label means the company does not plan to change the silicon. But the documentation also states that "it may be possible for BIOS to mitigate this erratum". Wccftech stressed that the label does not stop motherboard makers from addressing the issue through firmware updates.

There is currently no evidence that everyday applications or games are noticeably slowed down by the bug, according to Wccftech. The site advised against switching off Hyper-Threading as a precaution without further evidence, and noted that Intel gives no user level workaround.

## A familiar name in the errata list

For owners of 13th and 14th Gen systems, the news lands on top of a difficult history. In 2024 Intel traced widespread crashes on Raptor Lake desktop chips to elevated voltage requests that caused some processors to degrade permanently. The company released microcode fixes through BIOS updates and extended warranties for affected processors.

PC Gamer described the new erratum as far less serious than that episode. Errata of this kind are common: every modern processor ships with a list of known deviations from its specification, and most are handled quietly in firmware or never surface in normal use.

## What it means for you

If you own a 12th, 13th or 14th Gen Intel desktop or a laptop with a Meteor Lake or Arrow Lake-U chip, there is nothing to do right now beyond the usual advice. Keep your motherboard or laptop BIOS up to date, since that is where any mitigation would arrive. PC Gamer gave the same recommendation, which also applies to the older voltage fix.

Disabling Hyper-Threading would remove the condition described in the erratum, but it also costs multithreaded performance, and so far nobody has shown a measurable problem that would justify it.

Source: [PC Gamer](https://www.pcgamer.com/hardware/processors/intel-13th-gen-and-14th-gen-cpus-confirmed-to-have-yet-more-issues-this-time-thankfully-not-of-the-chip-killing-variety/), [Notebookcheck](https://notebookcheck.net/Intel-finds-Hyper-Threading-bug-affecting-multiple-Core-CPU-generations-but-has-no-fix-for-it.1468434.0.html), [Wccftech](https://wccftech.com/intel-discovers-hyper-threading-bug-that-affected-multiple-cpu-generations/), [PC Games Hardware](https://www.pcgameshardware.de/Core-i9-14900K-CPU-279978/News/HT-SMT-Fehler-Dokumentation-1561804/)
