---
title: "Intel patent filing describes a laptop that listens for coil whine and quiets itself"
description: "Two microphones would detect the high-pitched buzz and the system would adjust the processor's voltage. Intel has not announced any product that uses it."
cover: "/images/library/lib-hw-laptop-2/cover.webp"
coverAlt: "Laptop opened up for servicing"
coverCredit: "Photo: Solutionservice21 / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Laptop_open_servicing.jpg"
tags: [it-news, hardware]
date: 2027-01-02 07:26
image: /articles/intel-laptop-coil-whine-patent/share.jpg
---

Intel has described a way for laptops to detect their own electrical buzzing and reduce it while they run. The filing was published by the US patent office on December 31, 2026, and Wccftech wrote about it on January 1. It uses two microphones and small changes to how the processor receives power.

A patent filing shows what a company is researching. Intel has not said that any laptop will include this system, and there is no release date.

## Where the noise comes from

Many owners know coil whine as a faint high-pitched buzz, often heard during light work in a quiet room. Despite the name, coils are not always the cause. The filing focuses on tiny ceramic capacitors on the board. When the voltage on the power lines changes quickly, they vibrate, and the circuit board makes the vibration audible.

Modern processors switch between power states all the time to save energy, so those changes are frequent. Laptop makers can soften them with fixed settings in the BIOS. According to the report, such settings use extra battery power all the time, even when there is nothing to hear.

## How the system would work

Intel's idea is to act only when the noise can actually be heard:

1. One microphone sits in the base near the power components and the fan. A second one sits in the display lid and picks up background sound.
2. An audio processor compares the two signals. It knows the fan's speed and number of blades, so it can subtract the fan noise.
3. What remains is treated as buzzing from the capacitors.
4. If it is above a set limit and can be heard over the fan, an algorithm changes the power settings of the part responsible, such as the performance cores or the graphics.

Two settings are adjusted. One is the slew rate, which is the speed of a voltage change. The other is a short delay between changes, called hysteresis, which makes the capacitors vibrate less often. The algorithm can be based on fixed rules or on machine learning.

## The numbers in the filing

Intel gives an example with a file copy over USB. A delay of 50 milliseconds on the performance cores' power line cut the noise at 6.3 kHz by about 4 decibels, from about 14 to about 10.

The monitoring hardware would use 3.3 milliwatts and could save up to 200 milliwatts. Wccftech puts this at 9 to 30 minutes of extra battery life. These are Intel's own figures, and no independent test exists.

Most of the tuning would be done in the factory. The laptop would recalibrate only rarely, for example after a large firmware update or as parts age.

## Questions that remain

A microphone that monitors the machine will raise privacy questions if the idea reaches a product. The report does not say how the sound would be stored or whether users could switch the function off. It also leaves open how much an extra microphone and audio processing would add to the price.

## What it means for you

If your current laptop buzzes, this filing will not help you. Some simple checks can:

- Listen with the charger connected and then without it, because the power adapter may be the source.
- Install the latest BIOS or firmware from the manufacturer.
- Change the power mode in the operating system and see if the sound changes.
- If the laptop is new and the noise bothers you, use the return period. Coil whine is usually harmless, and a warranty claim may be rejected for that reason.

When you buy a laptop, check reviews that measure noise, and try the machine in a quiet room during the first few days.

Source: [Wccftech](https://wccftech.com/intel-patent-reduce-laptop-coil-whine-dynamic-voltage-control/)
