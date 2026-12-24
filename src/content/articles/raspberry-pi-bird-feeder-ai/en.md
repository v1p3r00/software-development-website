---
title: "Raspberry Pi bird feeder names its visitors and has heard 155 species since spring"
description: "A maker's 3D-printed feeder uses a Raspberry Pi 4 and camera to identify birds. A separate listening system has recognized 155 species by sound."
cover: "/images/library/lib-maker-raspberry/cover.webp"
coverAlt: "Raspberry Pi 4 single-board computer"
coverCredit: "Photo: Laserlicht / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_4_Model_B_-_Side.jpg"
tags: [it-news, maker, raspberry-pi]
date: 2026-12-24 07:01
image: /articles/raspberry-pi-bird-feeder-ai/share.jpg
---

A maker named Georg has built a bird feeder that recognizes which birds come to eat. A Raspberry Pi 4 and a camera sit inside a 3D-printed housing, and software identifies the species from the picture. A second system listens for bird calls and has recognized 155 species since spring 2026, Hackaday reported on December 23.

## What it is made of

The feeder is based on an existing 3D-printed design, which Georg adapted to give the birds a better perch. The camera uses the IMX477 sensor and has a switchable infrared filter.

The recognition runs in steps:

- **Frigate**, a program for security cameras, first detects that there is a bird in the picture.
- It passes the detection on through MQTT, a simple messaging protocol common in smart homes.
- **Yet Another Who's At My Feeder** then identifies the species, using a model trained on iNaturalist data.

Sound is handled separately. An audio source feeds BirdNET-Go, which identifies birds by their calls.

## The hard part is choosing the threshold

The program gives each identification a confidence score, and the owner has to decide how high it must be. Hackaday writes that "the tricky part was the balancing act." If the threshold is too low, the system names the wrong species. If it is too high, it misses birds that were really there.

## An owl nobody knew about

The microphone brought the biggest surprise. The system recorded about 4,500 calls from a tawny owl that Georg had not known was living nearby. An Egyptian goose, a rare visitor, was also recorded.

These figures come from automatic recognition, so some of the 155 species may be mistakes. BirdNET-Go hears calls from the whole area, which means that far fewer species may actually have visited the feeder.

## What went wrong

Two faults are worth knowing about if you plan something similar.

A flock of sparrows crashed the system. So many birds arrived at once that the software went over its memory limit.

The camera also fell out of its place. Georg then added an alert that reports when the picture is black, so a similar fault no longer goes unnoticed.

## What it means for you

You can start with less than the full system. Sound recognition alone finds more species, and it does not need a feeder or a camera.

If you want pictures too, keep these points in mind:

- Start with a medium confidence threshold and check the results by hand for a week or two before you change it.
- Limit how many detections are processed at once, so a flock does not use up the memory.
- Set up an alert for a missing or black picture.
- Point the camera and microphone at your own garden. A microphone can also pick up neighbors and passers-by, so do not keep recordings you do not need.

Clean the feeder regularly as well, because diseases spread easily where many birds eat in one place.

Source: [Hackaday](https://hackaday.com/2026/12/23/crashing-the-bird-feeder-party/)
