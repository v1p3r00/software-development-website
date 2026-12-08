---
title: "A solar powered robot jellyfish swims on its own"
description: "Robert Skinner's robot stores charge in capacitors and fires a cam-driven arm to push upward."
cover: "/images/library/lib-maker-solder/cover.webp"
coverAlt: "Electronics workbench with a soldering station"
coverCredit: "Photo: Windell Oskay from Sunnyvale, CA, USA / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Soldering_workbench.jpg"
tags: [it-news, maker, electronics]
date: 2026-11-28 15:15
---

Maker Robert Skinner has built a robot jellyfish that swims on solar power alone, storing energy in capacitors and releasing it in short bursts of movement. Zoe Skyforest covered the project for Hackaday on 28 November 2026, based on Skinner's build video.

## The power problem

Small solar panels are the obvious choice for a robot that should keep going without a charger, but they deliver little energy, especially under water. Hackaday puts it plainly: the panels "can't be counted on to produce a lot of energy." That is "[n]ot enough to run any sizeable motor on a continuous basis." Skinner's answer is to stop trying to run the motor continuously.

## How it works

The panels sit under water inside a waterproof housing. A circuit collects their output in a capacitor bank. When the stored charge is high enough, a microcontroller switches on a geared drive. The drive turns a cam that pushes the robot's silicone arms outward. Once the arms are fully extended they spring back, push the water away and move the robot upward. Then the cycle starts again as the capacitors refill.

This charge-and-release approach is common in low-power robotics. It lets a weak source drive a motor that it could never power directly, at the cost of moving only now and then instead of all the time. For a jellyfish, which naturally moves in pulses, the trade-off suits the design.

## What is missing

The Hackaday post gives no figures for size, speed, panel output or capacitor values, and there is no paper or parts list. The full design and testing details are only in [Skinner's video on YouTube](https://www.youtube.com/watch?v=35T9oz1o83g). Readers raised practical questions in the comments, for example how algae and sediment on the panels would affect performance over time, and suggested a fully sealed silicone body or simple BEAM-style circuits.

## Context

Robot jellyfish are a recurring research subject because soft, slow swimmers disturb marine life less than propellers do. Hackaday has covered other designs before, including a 2024 project. Skinner's version is a hobby build, but self-powered pulses make it one of the simpler ways to keep such a robot moving without a battery change.

Source: [Hackaday](https://hackaday.com/2026/11/28/robot-jellyfish-swims-on-solar-power/), 28 November 2026
