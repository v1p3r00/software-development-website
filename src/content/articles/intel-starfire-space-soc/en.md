---
title: "Intel unveils Starfire, a space-grade chip on 18A"
description: "The 8-core SoC is built to handle radiation and 125°C for more than ten years."
cover: "/images/library/lib-hw-wafer-2/cover.webp"
coverAlt: "Close-up of a patterned silicon wafer"
coverCredit: "Photo: Rob Bulmahn / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:5C2A5953R_-_49913961083_%E2%80%93_Silicon_Wafer_20200519.jpg"
tags: [it-news, hardware, chips, space]
date: 2026-07-13 13:15
---

Intel has shown a processor built for space. The chip family, called Starfire, is made on Intel's newest 18A manufacturing process and is designed to survive radiation and extreme temperatures in orbit, Wccftech reported on 13 July 2026. According to the published specifications, the chips are made in the United States for the US government.

## What Starfire is

Starfire is a system-on-chip, which means the processor cores, graphics, AI engine and input/output sit together in one package. Wccftech reported that it is essentially based on a Panther Lake laptop chip with four Xe3 graphics cores, adapted for space use. Intel lists two versions:

- A Low-Power model with a 10 W power budget, 4 performance cores at 1 GHz and 4 low-power efficiency cores at 850 MHz.
- A Performance model with a 35 W budget, the performance cores at 3.1 GHz and the efficiency cores at 2.1 GHz.

Both have 8 CPU cores in total. The graphics run at up to 1.0 GHz or 2.0 GHz depending on the model. The AI engine (NPU) delivers up to 45 or 75 TOPS. The CPU and NPU are built on 18A, while the graphics tile uses the older Intel 3 process. The parts are joined with Intel's Foveros 3D packaging.

Other listed features include 12 lanes of PCIe 4.0, support for LPDDR5 and DDR5 memory and an operating range from -55 °C to 125 °C.

## Built to survive radiation

Electronics in orbit are hit by charged particles that can flip bits, cause latch-ups that short-circuit parts of a chip, or slowly degrade it. Intel says Starfire is protected against total ionising dose (TID), single-event latch-up (SEL) and single-event effects (SEE), the three main kinds of radiation damage. The chips come with a warranty of more than ten years, which matches the long life of satellites.

Intel promises "market-competitive pricing." A specification slide lists availability in the third quarter of 2026.

## Why it matters

Space-grade processors usually lag far behind consumer chips. The radiation-hardened RAD750, a PowerPC design that has flown on NASA's Curiosity and Perseverance rovers, runs at around 200 MHz. Satellites and spacecraft now need far more computing power to process images and run AI models on board instead of sending raw data back to Earth.

A space chip on Intel's newest process is also a showcase for 18A, the node Intel is relying on to win back customers for its foundry business. US-made chips for government use are a natural first market, given the political push for domestic semiconductor supply.

Intel has not named the agencies or programmes that will use Starfire, and no independent test results have been published yet.

Also reported by [TechPowerUp](https://www.techpowerup.com/350713/intel-18a-silicon-goes-to-space-with-starfire-processors).

Source: [Wccftech](https://wccftech.com/intel-brings-18a-silicon-to-orbit-with-starfire-space-grade-soc/), 13 July 2026
