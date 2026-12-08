---
title: "Ubuntu moves to near-weekly kernel security updates"
description: "Canonical says it needs the faster pace because AI tools now find many more kernel bugs."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, kernel, vulnerabilities]
date: 2026-09-24 04:15
---

Canonical is changing how it ships Linux kernel updates for Ubuntu, moving to a two-week cycle that in practice delivers kernel fixes about once a week. The company says the change is a response to an "explosion" in reported bugs and vulnerabilities, much of it driven by researchers using AI to find issues. OMG! Ubuntu reported the change on 24 September 2026.

## The old schedule

Until now, Ubuntu's kernel team followed what it called a "4/2" schedule: a full kernel update every four weeks, with an urgent update two weeks later if needed. Canonical introduced that schedule in 2023, after criticism of how long it took to roll out fixes for the Zenbleed CPU vulnerability.

## The new cycle

The new model is a unified two-week stable release update (SRU) cycle that repeats continuously, so that kernel fixes roll out roughly weekly. In the first week, patches and builds are prepared and made available for testing. In the second week, testing and certification are completed and the stable updates are rolled out to systems. Because the cycles overlap, a new batch of fixes is always moving through the pipeline.

Users who need fixes even faster can enable the `-proposed` update pocket, but OMG! Ubuntu notes that this carries a risk, because those packages have not finished testing.

## Workarounds within 48 hours

Canonical also aims to provide or document workarounds within 24 to 48 hours of a vulnerability being identified, to "get environments into a defensible, safer state" before a patch ships. If no safe workaround exists, it will point users to general hardening steps.

## Why the change

Canonical cites a sharp rise in bugs and CVEs, largely because researchers now use AI models and agents to search code for vulnerabilities. The Linux kernel has seen a growing number of CVE assignments since the kernel project became its own CVE numbering authority in 2024, and AI-assisted research adds to that flow. A four-week cycle leaves systems exposed for longer when fixes are ready but not yet shipped.

## What it means for users

For most users nothing changes in practice except that kernel updates arrive more often, which may mean more frequent reboots unless Livepatch is used. Administrators of servers and fleets should check that their maintenance windows and update policies can keep up with a weekly rhythm.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/ubuntu-kernel-security-updates-faster), 24 September 2026
