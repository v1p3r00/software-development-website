---
title: "Attack takes Ubuntu websites, Snap Store and Launchpad offline"
description: "The outage started on 30 April, while the APT repositories stayed online."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, security, linux, networking]
date: 2026-05-01 11:15
---

Many of Canonical's websites and services went offline on the evening of 30 April 2026 in what the company called a "sustained, cross-border" attack. The outage hit the Snap Store, Launchpad, the Ubuntu security site and Canonical's own website. OMG! Ubuntu reported on the incident on 1 May 2026.

## What went down

Problems started at around 6 pm UK time on 30 April. At the time of the report, the following were among the services listed as offline or unreliable:

- archive.ubuntu.com, the main package archive
- security.ubuntu.com, lists.ubuntu.com, login.ubuntu.com and the Ubuntu keyserver
- the Livepatch API, Landscape and maas.io
- launchpad.net, where many PPAs are hosted
- the Snap Store and the Snapcraft website
- Canonical's website and some of its subdomains, such as contracts.canonical.com and portal.canonical.com

The author of the OMG! Ubuntu report noted that snap commands failed and the Snapcraft site would not load the night before publication.

## What still worked

Ubuntu's APT repositories are mirrored in many places around the world, so most users could still install and update packages through their local mirrors. ISO downloads, also served by distributed mirrors, were available. OMG! Ubuntu stressed that Ubuntu itself, the operating system on users' machines, was not compromised or directly affected.

## What Canonical says

Canonical described the incident as a "sustained, cross-border" attack and said it was "working to address" it, promising more details later. According to OMG! Ubuntu, the company did not use the term DDoS in its statement. A hacktivist group reportedly claimed responsibility, but Canonical has not confirmed this. Updates are posted on Canonical's status page.

## Why it matters

Canonical's infrastructure is a central point for millions of Ubuntu systems. Even when the OS is safe, an outage of the Snap Store, Livepatch or Launchpad can stop software installs, security patches and builds for companies and developers. The incident shows how much depends on a few services, and why mirrors and fallbacks matter for package distribution.

Also reported by: [PC Gamer](https://pcgamer.com/software/security/canonical-the-company-that-makes-ubuntu-linux-says-its-web-infrastructure-is-under-a-sustained-cross-border-attack)

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/05/ubuntu-websites-ddos-attack), 1 May 2026
