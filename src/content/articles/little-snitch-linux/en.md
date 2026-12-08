---
title: "macOS firewall app Little Snitch is now on Linux"
description: "The network monitor shows which apps connect where and lets users block them."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, security, privacy]
date: 2026-04-08 23:15
---

Objective Development, the Austrian company behind the macOS network monitor Little Snitch, has released a version for Linux. It shows which programs connect to the internet and lets users block them with rules. OMG! Ubuntu reported the release on 8 April 2026.

## How it works

Little Snitch for Linux is written in Rust and uses eBPF to intercept network traffic at the kernel level. It shows which processes open network connections and where they connect, and users can create rules to allow or block them.

Unlike the Mac version, the Linux app uses a web-based interface instead of a native window. That makes it possible to monitor a remote machine, such as a home server running Nextcloud or a media server, from any device with a browser.

## Why it was made

Christian Starkjohann, the creator of Little Snitch, built the Linux version after installing Linux on old hardware and feeling that the system was "naked" without it. Existing tools, including the open source OpenSnitch, did not offer what Starkjohann was looking for.

## A privacy tool, not a security tool

Objective Development describes the Linux version as a privacy aid rather than a security tool, unlike the macOS original. The reasons are technical. eBPF programs have strict resource limits, processes can find ways to evade monitoring, and linking network packets to the processes that sent them is hard on Linux.

## What it found on Ubuntu

During a week of testing on a standard Ubuntu installation, the developer saw nine system processes making internet connections, compared with more than 100 counted on macOS. Firefox contacted Mozilla advertising and telemetry servers at startup, and Visual Studio Code also sent telemetry. LibreOffice made no network connections while in use.

## Requirements and licence

Little Snitch for Linux needs kernel 6.12 or newer built with BTF support, which means Ubuntu 25.04 or later. Deb packages are available for x86-64, ARM64 and 64-bit RISC-V.

The app is free to download and use. It is not fully open source: the eBPF kernel component and the user interface are open, while the backend is closed. The developer calls it "free, functional, and open where it counts." Downloads are on the Objective Development website.

## Why it matters

Network monitoring has long been a gap on the Linux desktop compared with macOS. A polished tool from an established developer gives Linux users an easy way to see what their software sends, even if it should not be relied on as a firewall against determined malware.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/04/little-snitch-linux), 8 April 2026
