---
title: "Ubuntu plans Rust-based ntpd-rs as its default time sync"
description: "Canonical commits €40,000 a year to the Trifecta Tech Foundation and targets Ubuntu 27.04."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, distros, open-source]
date: 2026-07-04 07:15
---

Canonical wants Ubuntu to keep its clock in sync with software written in Rust. According to OMG! Ubuntu, which reported the plan on 4 July 2026, ntpd-rs is set to become Ubuntu's default time synchronisation client and server in Ubuntu 27.04. It will be available for testing in Ubuntu 26.10, due in October.

## What time sync does

Every computer needs an accurate clock. Logs, security certificates, scheduled tasks, file systems and network protocols all depend on it. Linux systems keep their clocks correct with the Network Time Protocol (NTP), which regularly asks time servers on the internet for the current time and adjusts the local clock.

Ubuntu changed its time sync tool once already in this cycle. Ubuntu 25.10 replaced systemd-timesyncd with chrony, a widely used NTP implementation written in C.

## What changes

The plan is to replace chrony with ntpd-rs. According to Jon Seager of Canonical, ntpd-rs will eventually also replace linuxptp and gpsd for time synchronisation uses. Those tools handle the Precision Time Protocol used in data centres and telecom networks, and time from GPS receivers. The change replaces the time daemon itself rather than adding layers on top of existing components.

## Why Rust

The main argument is memory safety. Many security flaws in system software come from memory errors, such as buffer overflows, that are common in C code. Rust prevents most of these at compile time. A time daemon runs with high privileges and talks to the network, which makes it a sensitive component to protect.

ntpd-rs is developed by the Trifecta Tech Foundation, a Dutch non-profit that builds open-source infrastructure software in Rust. To support that work, Canonical has become a Gold Sponsor of the foundation, committing €40,000 a year. Seager said Canonical is "excited to deepen our already productive relationship with the Trifecta Tech Foundation." Erik Jonkers, the foundation's chair, said the funding will help ensure the "long-term security and reliability" of its projects, which include ntpd-rs.

## Part of a bigger plan

The move fits a wider effort by Canonical to replace core system tools with Rust versions. Canonical co-sponsored sudo-rs, a Rust rewrite of the sudo command, which became the default in Ubuntu 25.10 and carried over into Ubuntu 26.04 LTS. Ubuntu 25.10 also switched to Rust-based core utilities. Not everyone is convinced. Critics say rewrites bring new bugs and compatibility gaps, and OMG! Ubuntu itself described Rust as "famed – some say overhyped – for its memory safety."

The testing phase in Ubuntu 26.10 will show whether ntpd-rs is ready to become the default for millions of desktops and servers.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/ubuntu-ntpd-rs-rust-time-sync), 4 July 2026
