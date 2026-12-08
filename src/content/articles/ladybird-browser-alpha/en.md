---
title: "Ladybird browser reaches alpha after four years"
description: "Linux and macOS test builds are out. Some sites do not work yet and the team makes no security promises."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Volunteer repairing a computer at a Linux Day event"
coverCredit: "Photo: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-news, linux, open-source, web]
date: 2026-11-24 02:15
---

Ladybird, an independent web browser built with its own engine instead of Chromium, WebKit or Gecko, has reached its first alpha release after four years of development. Joey Sneddon covered the release for OMG! Ubuntu on 23 November 2026.

## What the alpha is

The Ladybird team calls it a "modest, but functional" release for testing. Some sites will not work, others may crash, and the team says it makes "no promises about security." The browser is available for Linux, on x86-64 and Arm64, and for macOS on Apple Silicon only. Linux users can install it through Flatpak, and Ubuntu 24.04 and 26.04 users can add an apt repository.

## A browser from scratch

Almost every browser today is built on one of three engines: Google's Blink, Apple's WebKit or Mozilla's Gecko. Ladybird is different. According to the project's GitHub page, "HTML, CSS, the DOM, layout, JavaScript and WebAssembly are all implemented from scratch." The project grew out of the SerenityOS hobby operating system and is led by its founder, Andreas Kling. For memory safety, the team is adopting the Rust programming language and is porting C++ code with what it calls "human-directed" AI coding tools.

## What works

The alpha has tabs, at the top or optionally vertical, appearance settings including a forced dark mode, bookmarks, history, tab search, per-site settings, notifications and a downloads panel. A content blocker is built in. There are no extensions and no way to import data from other browsers yet. No default search engine is set, and users can choose among Google, DuckDuckGo, Ecosia and Kagi. For developers, WebDriver and the Firefox DevTools protocol are supported.

In testing for the article, Spotify and Netflix did not work well, and YouTube at 480p was choppy.

## Funding and controversy

Ladybird is financed through donations and sponsorships, not search engine deals or user data. Backers include Proton, Cloudflare, Shopify, Mitchell Hashimoto and 37signals. The article also notes that Kling has faced criticism over past comments about gender-neutral language and for resharing posts by 37signals co-founder David Heinemeier Hansson.

## Why it matters

A fourth independent engine would give the web more diversity at a time when Blink dominates. Ladybird is far from ready for daily use, and there is no date for a beta or stable release, but the alpha shows a credible start.

Also reported by [Ladybird](https://ladybird.org/posts/alpha/).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/ladybird-browser-enters-alpha), 24 November 2026
