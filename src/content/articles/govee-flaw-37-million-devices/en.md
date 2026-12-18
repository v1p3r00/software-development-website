---
title: "Govee app flaw could have let one researcher control 37 million smart home devices"
description: "A self-described accidental hacker could add himself to any Govee customer's app, switch on kettles and see home locations. Govee fixed the root cause in three days."
cover: "/images/library/lib-network-router/cover.webp"
coverAlt: "Wi-Fi router with external antennas"
coverCredit: "Photo: Dinkun Chen / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_Wi-Fi_ROUTER_TUF_6500.jpg"
tags: [it-news, security, gadgets, smart-home, iot]
date: 2026-12-18 07:24
image: /articles/govee-flaw-37-million-devices/share.jpg
---

A security flaw in the Govee smart home app made it possible to take control of other customers' devices, and the researcher who found it says he could have reached all 37 million Govee devices worldwide. Sammy Azdoufal, who describes himself as an "accidental hacker" and a white-hat researcher, reported the issue to Govee. The company fixed the root cause within three days, 9to5Mac reported on 17 December 2026, citing an investigation by The Verge.

## How it worked

According to Azdoufal, adding himself to the Govee app account of any customer was "trivially easy." He said "even a 14-year-old kid could have done it." Once added, he could control that customer's devices. He could also have locked users out of their own accounts.

The flaw also exposed location data. Govee collects users' latitude and longitude to calculate sunrise and sunset times for lighting schedules. Azdoufal found he could look up these coordinates through Govee's cloud, which reveals where a customer lives.

The published reports give few further technical details.

## Demonstrations

To show the impact, Azdoufal worked with a colleague at The Verge who uses Govee products. At her home, he:

- spelled out "I See You" with her outdoor Govee lights,
- switched off her outdoor lights,
- turned on a Govee electric kettle that had no water in it,
- started a backyard hose through a Govee Smart Water Timer,
- found her home location through the cloud data.

The kettle example shows that smart home flaws are not only about privacy. A kettle running empty or a water valve left open can cause physical damage.

## Not his first find

Azdoufal is known for an earlier incident. While trying to control his own robot vacuum with a PS5 gamepad, he ended up with access to about 7,000 robot cleaners belonging to other people.

## Govee's response

Govee says it fixed the root cause within three days and resolved most issues within nine. The company says there is no indication that anyone else exploited the flaw. It also admits that it will not fix every remaining issue until the end of the first quarter of next year. The reports do not mention a bug bounty payment.

## Why it matters for your business

- **Consumer IoT is a business risk.** Smart lights, plugs and kettles in offices, shops and rentals often run on consumer accounts with weak oversight. An account takeover can reach physical equipment.
- **Location data is sensitive.** Features that store coordinates for convenience, such as sunrise schedules, can reveal addresses if the cloud API leaks them.
- **Ask vendors about fix timelines.** Govee needs until the end of next quarter for full remediation. Companies that deploy such devices should know how fast a vendor patches.
- **Segment and review.** Keep smart devices on a separate network and review which accounts have access to them.

## What it means for you

Govee says the root cause is fixed. For owners, it is a good moment to check which people have access to your Govee account and to remove devices that are no longer in use.

Source: [9to5Mac](https://9to5mac.com/2026/12/17/accidental-hacker-took-over-govee-devices-could-have-controlled-37m-of-them/)
