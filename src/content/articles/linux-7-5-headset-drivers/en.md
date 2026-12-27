---
title: "Linux 7.5 adds battery drivers for Logitech and HP HyperX wireless headsets"
description: "Two new kernel drivers report battery level on the Logitech PRO X 2 LIGHTSPEED and HyperX Cloud III Wireless. Keyboards and a drawing tablet benefit too."
cover: "/images/library/lib-creative-studio/cover.webp"
coverAlt: "Control room of a recording studio"
coverCredit: "Photo: Iconicarecordings / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Iconica_Vegas_Recording_Studio,_Control_Room.jpg"
tags: [it-news, linux, gaming, linux-kernel]
date: 2026-12-27 07:05
image: /articles/linux-7-5-headset-drivers/share.jpg
---

Linux 7.5 will be able to show the battery level of more wireless gaming headsets. Two new drivers, one for Logitech and one for HP HyperX models, were merged with this cycle's updates for input devices, Phoronix reported on December 26.

The changes arrived through the HID subsystem. HID stands for Human Interface Device, the part of the kernel that looks after keyboards, mice, drawing tablets, game controllers and similar accessories.

## The two new headset drivers

The Logitech driver is called hid-logitech-headset. It reads battery information from the company's wireless gaming headsets through a channel that the manufacturer defined for its own use. The first supported device is the PRO X 2 LIGHTSPEED.

The HP driver is called hid-hp. It reports the battery level and also whether the headset is connected. It has been tested on only one model, the HyperX Cloud III Wireless. Owners of other HyperX headsets should not assume that theirs will work until someone confirms it.

Neither driver is about sound quality. The work concerns status information, which the kernel can then pass on to other software.

## SteelSeries gets more as well

The update also extends support for SteelSeries products. The Arctis Pro Wireless headset is now recognized, and the Rival 3 Wireless mouse can report its battery level.

This fits a wider pattern. Linux 7.4, released on December 20, already brought a driver that shows the battery level and charging status of several Pulsar gaming mice. In 7.5, the Pulsar work grows to include a gaming mouse from Akko.

## Laptops, a handheld and a drawing tablet

The rest of the list covers quite different hardware:

- **ASUS Zenbook Duo:** several keyboard fixes for the laptop with two screens.
- **Lenovo X13:** backlight support for the keyboard in the detachable folio case.
- **Lenovo Legion Go:** fixes for how the handheld's controllers are managed.
- **XP-Pen Artist 12:** support for the drawing tablet through the UCLogic driver.

## When it reaches your computer

Linux 7.5 is still in development. Phoronix expects the stable version around the end of February. After that, each distribution decides when to ship it. Those with rolling updates tend to get there first, while long-term releases often stay on an older kernel.

Whether you then see a battery icon also depends on your desktop environment. The kernel supplies the number, and another program has to display it. Phoronix does not say which desktops will show the new headsets.

## What it means for you

If you own a PRO X 2 LIGHTSPEED or a Cloud III Wireless, there is nothing to do today except wait for a distribution with kernel 7.5. You can check your current version by typing `uname -r` in a terminal.

If you have a different Logitech or HyperX model, keep an eye on later kernel versions. New drivers often begin with one tested device, and more can be added once users report results.

Source: [Phoronix](https://www.phoronix.com/news/Linux-7.5-HID), [Phoronix (release timing)](https://www.phoronix.com/news/Linux-7.5-Networking-QUIC)
