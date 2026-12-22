---
title: "Maker builds a tiny 3D printed mechanical seven-segment digit driven by one stepper motor"
description: "Two stacks of printed cams push orange segments through a black front plate. The design files are promised once testing is finished."
cover: "/images/library/lib-maker-arduino-2/cover.webp"
coverAlt: "Arduino board wired to a breadboard"
coverCredit: "Photo: Valerio Bozzolan / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Linux_Day_Ivrea_2021_-_talk_FabLab_Arduino_sensore_qualit%C3%A0_aria.jpg"
tags: [it-news, maker, 3d-printing, electronics]
date: 2026-12-22 07:00
image: /articles/smallest-3d-printed-seven-segment/share.jpg
---

A maker known as sjm4306 has built a mechanical seven-segment digit in which the entire moving mechanism is 3D printed. Hackaday presented the project on December 21 and called it the smallest of its kind it has seen so far. Orange segments slide out from behind a black front plate to form the numbers 0 to 9, and a single stepper motor does all the work.

## How it works

Behind the front plate sit two stacks of cams, connected by a pair of gears. As the motor turns them, the shape of each cam decides whether its segment is pushed forward or pulled back. One digit follows another in a fixed order.

To find its starting position, the mechanism uses a magnet and a Hall-effect sensor, which detects the magnet as it passes. The cams and the gears are printed too. The motor is held by ordinary M3 metal screws, because printed ones might shear off.

The project page on Hackaday.io sets the target: a digit height not much larger than 2 inches, about 5 cm, printable with a standard 0.4 mm nozzle and little filament. The page gives no final measurements yet.

[Video from sjm4306 showing the mechanical digit](https://www.youtube.com/watch?v=cxRs64RwKb0)

## Friction was the main problem

Small mechanisms suffer more from friction, and this one was no exception. In the first version the segments ran on printed rails. It was hard to turn and there was a risk of breaking the axles. The maker replaced most of the rails with freely moving arms that snap into place.

The project log is open about the weak points. The snap-on arms loosen when they are removed, and the G segment, the middle bar, sometimes got stuck. A redesigned cam plate solved that, and the log says it works with the motor attached. At the last update the sensor test was still waiting for magnets to arrive.

## Why use a mechanical display

An LED digit needs power all the time it is lit and can be hard to read in bright light. A mechanical digit is visible like print on paper and only needs energy when it changes. The price is size, noise and complexity, which is why such displays rarely fit in small devices.

Commenters on Hackaday suggested using it in a desk clock. One reader pointed out that an e-ink display would use even less energy.

## What it means for you

The files are not available yet. In the comments sjm4306 wrote that test software for Arduino is in progress and that the files should follow in a week or two if no major changes are needed. A software library for controlling several digits together is also planned.

If you want to build one, follow the Hackaday.io page and wait for the tested version. Until then the log is worth reading for its practical notes on friction, tolerances and snap-fit parts at small scale.

Source: [Hackaday](https://hackaday.com/2026/12/21/building-the-smallest-3d-printed-seven-segment-display/), [Hackaday.io](https://hackaday.io/project/207671-smallest-3d-printed-mechanical-seven-segment-digit)
