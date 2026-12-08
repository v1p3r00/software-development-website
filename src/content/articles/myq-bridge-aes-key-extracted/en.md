---
title: "Hacker extracts the AES key from a MyQ garage door bridge"
description: "Kusha read the key through the SWD debug pins and used a local MQTT broker so the device stops rebooting when offline."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Close-up of an electronic circuit board"
coverCredit: "Photo: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-news, security, reverse-engineering]
date: 2026-11-19 17:15
---

A hacker known as Kusha has stopped a LiftMaster myQ garage door bridge from rebooting itself whenever it cannot reach the manufacturer's cloud, by extracting the device's encryption key and pointing it at a local server. Maya Posch covered the project for Hackaday on 19 November 2026.

## The problem

The device is the LiftMaster MyQ Home Bridge, model 819LMB. LiftMaster is a brand of Chamberlain, which has a history of conflict with home automation users over access to its myQ cloud. Even when used only locally, the bridge "still insists on connecting to certain remote servers, and even reboots constantly due to time-outs," Hackaday writes. For anyone who wants to keep the garage door off the internet, that makes the device close to useless.

## Getting the key

The bridge talks to its servers over MQTT, a lightweight messaging protocol, and encrypts that traffic. The key is stored on the device's Cortex-M4 microcontroller. The board leaves the SWD debug pins accessible, and so does the rest of the circuit. That made it possible to wire up the chip and read out the key with a short Arduino sketch, which is published on GitHub.

## Faking the cloud

With the key in hand, Kusha runs a local MQTT broker that uses it and answers the bridge's regular check-ins. A local DNS server redirects the manufacturer's mqdevice.com domains to that broker. The bridge believes it is talking to the cloud, stops timing out and no longer reboots. The setup comes with a Docker configuration, so others with the same model can run it more easily.

## Why it matters

Many smart home devices are built to depend on a vendor's cloud, even for features that could run locally. When the cloud changes, closes or is simply blocked by the owner, the hardware stops working well. Projects like this show how open debug ports and simple tools can give owners back control over devices they bought. They also show that a key stored on an unprotected chip is only as secret as the board is closed.

Also reported by [Kusha's blog](https://kusha.me/blog/stop_myq_homebridge_819lmb_rebooting/).

Source: [Hackaday](https://hackaday.com/2026/11/19/preventing-a-garage-door-opener-from-rebooting-when-offline/), 19 November 2026
