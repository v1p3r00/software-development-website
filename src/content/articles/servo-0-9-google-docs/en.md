---
title: "Servo 0.9 ships 585 commits, can now load Google Docs and adds JavaScript-free popovers"
description: "The Rust-based Servo browser engine's 0.9 release adds JavaScript-free popovers, loads Google Docs behind a flag and raises its Speedometer 3.1 score by 55 percent."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Developers working on laptops at a hackathon"
coverCredit: "Photo: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-news, open-source, servo, rust]
date: 2026-12-12 07:24
image: /articles/servo-0-9-google-docs/share.jpg
---

The Servo project released version 0.9.0 of its Rust-based web browser engine on Friday, 11 December. The release bundles 585 commits from 67 contributors since version 0.8.0, which came out a month earlier. Its most visible milestone is that Google Docs now loads in Servo when experimental web platform features are turned on. Phoronix described that as "a big step forward in usability for Servo."

Servo started at Mozilla as a research engine written in Rust and is now an independent open source project. It ships monthly releases and offers an embedding API so other applications can use it to render web content.

## Popovers, dialogs and forms

The headline feature in the release post is support for the HTML popover attribute. "Servo now supports the popover attribute, so you can build things like menus or tooltips without JavaScript," the project wrote. Popovers close when the user clicks outside them or presses Esc. Modal dialogs now block the rest of the page, and both render in the top layer with support for the ::backdrop pseudo-element.

Form handling also improved. Servo adds the :user-valid, :user-invalid, :required, :optional, :in-range, :out-of-range and :default pseudo-classes, plus :focus-visible and :focus-within. The showPicker() method is supported, and select menus now open on mousedown as they do in other browsers.

On the CSS side, the release adds align-content for block containers and table cells, text-underline-offset, the new random() function, partial support for dominant-baseline and animated @property values. Right-to-left layouts get fixes for scroll start position and list indentation.

## Real sites and speed

Beyond Google Docs, WebGPU demos now work with the same experimental flag. Cookiebot consent dialogs are faster, and Cloudflare's challenge widget now appears, although verification does not pass yet.

The performance numbers are the strongest part of the release. Servo's Speedometer 3.1 score rose from 7.66 in version 0.6.0 to 11.84, an improvement of 55 percent. Average memory use fell from 2,833 MB to 1,063 MB, and peak memory dropped from 4,883 MB to 1,255 MB. Text shaping now uses HarfRust by default, and DOM methods such as matches(), closest() and querySelector() benefit from cached parsed selectors.

## Embedding and work in progress

For developers who embed Servo, Android builds now manage the on-screen keyboard and expose page load callbacks. The C API lets applications control frame timing, WebDriver waits for page loads and new windows, and embedders can supply their own TLS crypto provider.

Several features are still behind flags, including vertical writing modes, WebGL 2 improvements, screen reader navigation, folder uploads, HTTP cache persistence and WebXR on Windows with OpenXR headsets such as the Meta Quest 3.

## Funding

The project lists 11 new contributors in this release. Recurring donations stand at 7,854 dollars a month, down 3 percent from October, and 39 GitHub users that depend on Servo sponsor it through thanks.dev.

## What comes next

Servo is not yet a daily browser replacement, and the Google Docs and WebGPU support still sits behind an experimental switch. Still, the combination of better site compatibility, lower memory use and a growing embedding API makes it more practical for projects that want a small, memory-safe rendering engine. With a monthly cadence, the features now behind flags are the ones to watch in the next releases.

Source: [Servo blog](https://servo.org/blog/2026/12/11/servo-0.9.0-release/), [Phoronix](https://www.phoronix.com/news/Servo-0.9-Released)
