---
title: "Skyscraper brings Bluesky to the Linux terminal"
description: "The text-mode client reads timelines and posts without a browser."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, open-source]
date: 2026-04-04 02:15
---

Skyscraper is a new open-source client that brings Bluesky to the terminal. The program is written in Rust by developer Cameron Banga and is published on GitHub. OMG! Ubuntu covered it on 4 April 2026 and tested it on Ubuntu 24.04 LTS.

## What it does

Skyscraper covers the basics of using Bluesky from a command line. It can browse the timeline, write posts, reply, repost, like, open profiles and follow threads. Everything is driven from the keyboard: the arrow keys and Enter move through the interface, and Esc goes back.

OMG! Ubuntu is clear that this is "not a full-featured client." Skyscraper cannot show images, not even in terminals such as Kitty that can draw pictures. It has no notifications panel and no direct messages.

## Installing on Ubuntu

The project mainly targets macOS, where it installs through Homebrew. On Linux it has to be built from source. OMG! Ubuntu's steps for Ubuntu are:

- install the tools with `sudo apt install rustup build-essential pkg-config libssl-dev`
- clone the repository from GitHub
- run `rustup default stable`
- build with `cargo build --release`, which places the binary in `target/release/`

Moving the binary to `~/.local/bin` lets you start `skyscraper` from any directory. If the rustup package from apt gives trouble, the official installer from rustup.rs is an alternative.

## Logging in

On first start Skyscraper asks for a Bluesky handle and an app password. This is not the account password. App passwords are created in Bluesky's Privacy and Security settings and can be revoked separately, so a third-party program never sees the main password.

## Other terminal options

Skyscraper is not the only way to use Bluesky without a browser. OMG! Ubuntu also points to bsky, a client written in Go that suits scripting better, and Perch, a Rust client that works with both Bluesky and Mastodon.

## Why it matters

Bluesky's open AT Protocol makes it easy for independent developers to build their own clients. Terminal clients like Skyscraper are light, fast to use over SSH and fit people who spend most of their day in a shell. The source code is available in the [Skyscraper repository on GitHub](https://github.com/CameronBanga/cli-2026-skyscraper_command_line).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/04/skyscraper-bluesky-terminal-client-linux), 4 April 2026
