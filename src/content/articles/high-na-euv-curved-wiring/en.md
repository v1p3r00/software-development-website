---
title: "Samsung, imec and ASML print curved chip wiring in a single High-NA EUV exposure"
description: "The lines sit 18 nanometers apart. A design study by imec predicts about 2.5 percent higher clock speeds, which no real chip has confirmed so far."
cover: "/images/library/lib-hw-wafer/cover.webp"
coverAlt: "Silicon wafer with rainbow reflections"
coverCredit: "Photo: Enrique Jiménez / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Silicon_Wafer_20190210.jpg"
tags: [it-news, hardware]
date: 2027-01-01 07:13
image: /articles/high-na-euv-curved-wiring/share.jpg
---

Research center imec, Samsung Electronics and ASML have printed curved metal wiring for chips in a single exposure with a High-NA EUV machine. The lines repeat every 18 nanometers. The partners announced the result on December 14, 2026 at the IEDM chip conference, and Tom's Hardware published a closer look on December 31.

An accompanying imec design study estimates that a processor block with such wiring could run about 2.5 percent faster. That number comes from a simulation of a design. Nobody has measured it on a finished chip.

## Why curves help

A chip has more than a dozen layers of metal wiring that connect its transistors. In the most advanced chips the lowest layers consist almost entirely of straight, parallel lines, because these are the easiest pattern to print at very small sizes. If a signal has to move sideways to a neighboring track, it must go up to another layer and come back down. Each of these vertical connections, called vias, adds resistance and takes up space.

A curved line can simply bend to where it is needed. The imec study compared curved and straight layouts in the lowest metal layer and found these differences:

- **11 percent more free room** in the next layer up for connecting circuit blocks.
- **9 percent less metal** used across layers 3 to 13.
- **13 percent fewer vias** between layers 2 and 12.
- **About 3 percent lower** resistance and capacitance, according to Tom's Hardware.

Lower resistance and capacitance let signals travel faster, which is where the estimated 2.5 percent comes from. The test design was an Arm Cortex-M0, a very small processor core, on imec's A10 process, which belongs to the 1 nm class.

## What High-NA adds

EUV machines print chip patterns with extreme ultraviolet light. ASML of the Netherlands is the only company that makes them. NA stands for numerical aperture, which describes how much light the optics can collect. Today's EUV machines work with 0.33, while High-NA raises that to 0.55 and can draw finer details.

Without it, manufacturers often have to split a dense layer into several exposures and line them up precisely. One exposure means fewer steps and fewer chances for error. The machines are very expensive, so chipmakers want proof that the saved steps are worth the price.

## The electrical test

The team also built test structures with lines made of ruthenium, a metal that suits very narrow wires better than copper. The partners say the measurements showed lines without breaks or shorts, and they call it the first electrically working demonstration at this spacing. Tom's Hardware adds that the lines were 100 micrometers long and that the share of good results varied across the wafer.

Not everyone is convinced. An analyst who posts on X as lithos_graphein pointed to what looked like two shorts and one break in the microscope image that imec published. Another observer noted that line ends were 5 to 7 nanometers shorter than intended. These are readings of a single picture, and they do not disprove the electrical results.

## When it could reach products

This is research, and no product has been announced. It is unclear whether the method can reach the yield that mass production needs. A working test structure is a long way from a processor with billions of transistors, where every layer has to succeed.

Chip design software would have to adapt as well. Design tools and rules have been built around straight lines for years, and curved shapes need more computing work to check. For now, the result tells chipmakers that curved wiring at this size can be printed in one step.

## What it means for you

Nothing changes in the phones and laptops you can buy in 2027. Gains of 2 or 3 percent sound small, but modern chip generations are made up of many such steps, and together they decide how fast a device is and how long its battery lasts.

Source: [imec](https://www.imec-int.com/en/press/samsung-imec-and-asml-demonstrate-high-na-euv-single-patterning-curvilinear-metal-layouts), [Tom's Hardware](https://www.tomshardware.com/tech-industry/semiconductors/high-na-euv-unlocks-curved-chip-interconnects-that-improve-chip-frequencies-early-imec-design-study-demonstrates-2-5-percent-frequency-gain-on-1nm-class-process)
