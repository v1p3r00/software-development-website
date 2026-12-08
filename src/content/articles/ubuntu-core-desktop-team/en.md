---
title: "Canonical forms a team to speed up Ubuntu Core Desktop"
description: "Builds are promised before Ubuntu 27.04."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, distros]
date: 2026-10-28 21:45
---

Canonical has restarted work on Ubuntu Core Desktop, its immutable, snap-based desktop, and set up a dedicated team for it. Jon Seager, VP of Engineering for Ubuntu at Canonical, announced the plan on the Ubuntu Discourse forum on 28 October 2026. Builds are promised ahead of Ubuntu 27.04, due in April 2027.

## What Ubuntu Core Desktop is

Ubuntu Core is Canonical's operating system for devices, built entirely from snap packages with a read-only base. Core Desktop applies the same idea to the desktop. The forum post describes it as "Canonical's (currently unreleased) immutable and attestable Linux desktop." Canonical first showed it in 2023 as a developer preview, but the project then went quiet. According to OMG! Ubuntu, the lack of visible progress and fresh builds had led many to doubt the company's commitment.

## The new team and the plan

A "dedicated, cross-functional team" now works on the project. It has rebuilt the build pipelines and images and moved the base to `core26`. Canonical is also working with the KDE Neon Core team and the consultancy enioka Haute Couture. The post says Core Desktop "should not be limited to the GNOME ecosystem", so a KDE Plasma version is part of the plan.

In the coming weeks Canonical wants continuous testing and daily image builds. Over the next release cycle the desktop stack is to be split into modular snaps so that parts can be replaced independently.

## Three first use cases

- a browser-centric machine with Firefox and Chromium snaps and permission prompts for camera and microphone
- a developer workstation using LXD and Canonical's Workshop tool for sandboxed environments, which is also meant to keep coding agents away from the host system
- a gaming machine with the Steam snap, Proton and graphics components that update independently

## The classic desktop stays

The post is clear on one point: "Ubuntu Desktop in its present form is not going away." In the long run, though, Canonical wants Core Desktop to become the default Ubuntu desktop over time.

## Open problems

OMG! Ubuntu names an "app gap". Some popular Linux software is missing from the Snap Store or lacks features there. Apps that need classic confinement, such as Visual Studio Code, cannot run directly on Core. Canonical's preferred answer is to run such apps inside a Workshop container and show their windows on the host, similar to how Windows runs Linux apps through WSLg.

Also reported by: [Phoronix](https://phoronix.com/news/Ubuntu-Core-Desktop-2026)

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/ubuntu-core-desktop-2704), 28 October 2026
