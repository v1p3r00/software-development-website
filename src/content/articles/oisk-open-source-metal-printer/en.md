---
title: "OISK publishes an open source metal 3D printer that works with steel powder"
description: "The German-made prototype printed a stainless steel boat in about six hours with a 60 W diode laser. A 200 W fiber laser version has made its first part."
cover: "/images/library/lib-3dp-printer-3/cover.webp"
coverAlt: "3D printer in a fab lab"
coverCredit: "Photo: Adoscam / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Imprimante_3D.jpg"
tags: [it-news, 3d-printing, open-source, metal-printing]
date: 2026-12-29 07:07
image: /articles/oisk-open-source-metal-printer/share.jpg
---

The OISK Metal 3D Printer is a metal printing machine whose design files are free for anyone to download and copy. Hackaday presented it on December 28, 2026. The prototype melts stainless steel powder with a laser, and it has already produced a complete 463-layer test part in about six hours.

## Who is behind it

OISK stands for Open Industrial Starter Kit. The machine was designed and built by the company InMachines Ingrassia for a research project at Fab City Hamburg. The aim, according to the project page, is to make metal printing accessible outside the closed and expensive market for industrial machines.

## How it works

The method is called laser powder bed fusion. A blade spreads a thin layer of metal powder, a laser melts the shape of that layer, the platform moves down and the process repeats.

Oxygen would damage the hot metal, so the closed chamber is filled with nitrogen. The project says the oxygen level typically falls below 0.5% after flushing.

The machine can use two different light sources:

- **60 W blue diode laser:** it rides on a moving frame above the powder. This is the tested version.
- **200 W fiber laser:** mirrors steer the beam. In December 2026 this version printed its first part, a test cube.

The tested material is 316L stainless steel. Layers are 0.075 mm thick. Hackaday identifies the finished test part as a Benchy, the small boat that 3D printer owners often use to check their machines.

## What is available

The repository contains CAD models, circuit board files, a preliminary parts list, settings and an interactive assembly manual. Hardware files are under the CERN-OHL-W licence, while the manual and pictures use CC BY-SA 4.0.

Not everything is finished. The source code for part of the firmware is still in preparation, the wiring diagrams are drafts and the slicer app is being adapted to the machine.

## Limits

The project calls its settings prototype research and says they are not a qualified production process. The diode version works within a narrow range. Some earlier test parts came apart after a few millimetres of height when they received steady high energy. Settings for the fiber laser still have to be developed.

Do not use such parts where a failure could hurt someone. We found no total price for the machine on the pages we read.

## Safety comes first

Fine metal powder is dangerous to breathe and can burn. The lasers can blind a person in an instant, and leaking nitrogen can push the oxygen out of a small room without any smell. The developers keep the prototype in a separate tent with an air filter.

Hackaday also warns that this needs far more precautions than ordinary plastic or resin printing. It is not a project for a home garage.

## What it means for you

For universities, FabLabs and small engineering firms, the open files are a chance to study every part of a metal printer and test their own settings. A company that only needs a few metal parts will get them faster and more safely from a printing service.

The team plans a full series of tests with the fiber laser and complete documentation. No date has been published.

Sources: [Hackaday](https://hackaday.com/2026/12/28/open-source-laser-powder-bed-fusion-machine/), [OISK on GitHub](https://github.com/Open-Industrial-Starter-Kit/metal-3d-printer)
