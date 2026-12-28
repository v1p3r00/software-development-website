---
title: "A 3D printed rover explores a collapsed tunnel at a 1914 fortress near Kraków"
description: "Jenot, a homemade tracked rover with a Raspberry Pi and a 40 m Ethernet cable, filmed a tunnel nobody should enter. A branch almost kept it there."
cover: "/images/library/lib-3dp-printer-2/cover.webp"
coverAlt: "Desktop 3D printer in a library makerspace"
coverCredit: "Photo: John Abella / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Delaware_Libraries_Ultimaker_3D_Printer_Build-02.jpg"
tags: [it-news, 3d-printing, maker]
date: 2026-12-28 07:03
image: /articles/3d-printed-rover-collapsed-tunnel/share.jpg
---

A maker who goes by CptYaszczur has built a 3D printed rover together with their son and sent it into a partly collapsed tunnel near Kraków, Poland. The rover, named Jenot, reached the end of the passage, sent back video and got stuck about three metres from the exit on its way out. Hackaday featured the project on December 27.

https://youtu.be/5FAF1ir7-8M

## A tunnel too risky for people

The place is the Witkowice cavern, a side structure of the Kraków Fortress that dates from 1914. There are two tunnels here about 10 metres apart. One is blocked after 6 to 7 metres. The other has an entrance only about 30 centimetres high, but it is intact further in, so it became the target.

The author strongly advises against entering such places. A small remote-controlled vehicle with a camera is a much safer way to look inside.

## What the rover is made of

The base is a modified version of Dejan's Fully 3D Printed TANK, a paid design from the HowToMechatronics project. The changed parts include shells and covers with a grid of holes for accessories. The project also served as the reason to buy a 3D printer.

- Printing time: about 200 hours in total
- Tracks: 156 printed links, 78 on each side
- Motors: two 12 V motors with about 56 revolutions per minute, chosen over a 500 rpm version
- Computer: Raspberry Pi 3B+
- Camera: a Creative Live! Cam 1080p webcam
- Connection: a 40 metre Ethernet cable

The cable carried both video and control signals. It also acted as a lifeline. The cable was fixed with a strain relief, and the builders tested before the trip that the whole rover could be lifted by it.

## How it is controlled

The first version of the software is written in Python and sends two data streams over the cable. The Raspberry Pi compresses 720p video with its built-in hardware encoder, and a laptop shows it with a delay of about half a second. A gamepad controls the motion, with one stick for each track.

This version had no safety stop if the connection was lost. A later rewrite in C++ halts the rover after 300 milliseconds without a signal. The code is public on GitHub.

## Saved by its tail

Inside, the rover came to a fork with collapsed passages to the left and right. There seemed to be about 20 centimetres of space near the ceiling, but Jenot could not climb that high. The project page also mentions a chamber with steel beams in its ceiling.

The trouble came on the way back. A branch, leaves and a larch cone got caught in the tracks, and full power did not free them. The team used the one working track to turn the rover until its tail faced them, and then pulled it out by the cable. At home they found another fault: a drive wheel had come loose on the motor shaft.

The video was useful afterwards too. The author made a rough 3D model of the cavern from its frames with the COLMAP program. The author calls it a sketch and not a measurement.

## What it means for you

The parts are ordinary: a webcam, an older Raspberry Pi, two motors and a network cable. If you want to build something similar for a crawl space or a drain, three lessons carry over. Use a cable that can pull the machine out, choose slow motors with more force, and add a safety stop from the start.

Before you explore an old military site, check who owns it and whether you need permission. That question also came up among Hackaday's readers.

Sources: [Hackaday](https://hackaday.com/2026/12/27/building-a-rover-to-explore-a-collapsed-tunnel/), [Jenot project page](https://hackaday.io/project/207877), [Project details](https://hackaday.io/project/207877-jenot-a-3d-printed-tracked-rover-vs-a-collapsed-1914-fortress-tunnel/details)
