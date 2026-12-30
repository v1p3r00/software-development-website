---
title: "A Christmas ornament rings a bell whenever a muon from space passes through it"
description: "Maker Sean Hodgins built the detector around an ESP32-S3 and published the project on GitHub. It also reacts to ordinary background radiation."
cover: "/images/library/lib-maker-solder-2/cover.webp"
coverAlt: "Home electronics workbench with tools and parts"
coverCredit: "Photo: James Bastow / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Electronics_workbench.jpg"
tags: [it-news, maker, science]
date: 2026-12-30 07:00
image: /articles/muon-detector-christmas-bell/share.jpg
---

Maker Sean Hodgins has built a Christmas tree ornament that rings a small bell each time it detects a muon, a particle created by cosmic rays. Hackaday presented the project on December 29, 2026. The design files are on GitHub, so others can study it or try to build one.

Hodgins wanted to "decorate the Christmas tree with as close to real stars as possible."

## What a muon is

Cosmic rays are fast particles that arrive from space. When they hit the upper atmosphere, they create new particles, and one kind is the muon. A muon is similar to an electron but much heavier. Many of them reach the ground and pass through roofs, furniture and people without anyone noticing.

You cannot see or feel them, so you need a detector. Large ones stand in research laboratories, but a simple version can be small enough to hang on a tree.

## How the ornament notices it

Inside are two pieces of a special plastic called a scintillator, stacked 15 mm apart. When a particle crosses this plastic, it gives off a very faint flash of light. A sensor on each piece, a silicon photomultiplier, turns the flash into an electrical pulse.

The pulse lasts about 100 nanoseconds, which is too short for the small controller in the ornament. The circuit therefore stretches it to 20 microseconds. An ESP32-S3 chip, a cheap controller with Wi-Fi, then reads the signal.

The important trick is the pair. If both plastic pieces flash at nearly the same moment, a single particle has probably gone through both, and that is likely a muon. If only one flashes, the source is more likely radiation from nearby, such as radon in the air or the dial of an old radium watch.

## Bell, light and web page

For a likely muon, a small motor rings the bell and the light turns teal. For background radiation, the ornament makes a quiet click and glows red. The controller also runs a live web page with the measurements. Power comes from a rechargeable 18650 battery.

Outside light would disturb the sensors. The plastic is therefore wrapped in aluminium foil and black tape and sits in a 3D-printed case. Foam and optical gel press it against the sensor.

https://www.youtube.com/watch?v=GhGmhIRKtfk

## Based on a teaching project

The ornament builds on Cosmic Watch, a project by Spencer Axani and colleagues that is linked to the Massachusetts Institute of Technology. It explains how to make a small muon detector, and a scientific paper describes the design.

## What it means for you

This is a good project for a physics class or a maker club, because the result can be heard as well as measured. It is not a first soldering exercise. The sensors run at 29 volts, the case has to be completely lightproof, and the battery needs proper handling.

Do not use it as a safety device. The ornament shows that radiation exists around us, but it is not a calibrated radon or dose meter. If you are worried about radon at home, use a certified test.

Source: [Hackaday](https://hackaday.com/2026/12/29/a-muon-was-detected-to-ring-this-bell/)
