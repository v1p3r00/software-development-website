---
title: "Parcel 3 alpha rewrites the web bundler in Rust, but an outside speed test is mixed"
description: "The project reports builds up to 108 times faster than Parcel 2. An outside benchmark shows quick builds and slower live updates than Rspack."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Program code on a computer monitor"
coverCredit: "Photo: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-news, programming, web]
date: 2026-12-31 07:22
image: /articles/parcel-3-rust-alpha/share.jpg
---

Parcel, an open-source tool that prepares the code of websites for the browser, has been rewritten from scratch in Rust. The first alpha of Parcel 3 came out on November 4, 2026, and InfoQ reviewed the state of the project on December 30. The developers promise builds up to 100 times faster than in version 2. A test from outside the project gives a more mixed picture.

A bundler collects a site's scripts, styles and images, translates them and packs them into files that a browser can load quickly. Parcel became known for doing this with almost no configuration.

## Why the team started again

Parcel 2 already had several parts written in Rust, but its core was still JavaScript. According to the announcement, that limited speed, because threads could not share memory and data had to be converted again and again between workers and languages.

Version 3 is a single program under 30 MB that needs neither Node.js nor any npm packages. Parcel 2 took up about 120 MB with its dependencies.

Plugins can now be written in Rust, Go, Swift or C. JavaScript plugins still work, but they run on the small QuickJS engine, which is slower than the one in Node.js at full load. The team recommends it only for plugins that run rarely.

## The project's own numbers

The announcement compares cold development builds, meaning builds without any saved results:

- **Documentation site, about 340 pages:** 87.59 seconds before, 0.81 seconds now, 108 times faster
- **Library of about 160 packages:** 131.47 seconds before, 2.71 seconds now, 49 times faster
- **Storybook with about 100 entries:** 16.62 seconds before, 0.57 seconds now, 29 times faster

Memory use on the documentation site fell from 13.9 GB to 2.1 GB. The "100x" in the headline therefore describes the best of the three cases. The comparison is also only with Parcel's own previous version, and the page does not state the hardware.

## What an outside test shows

InfoQ also cites a public benchmark maintained by rstackjs, the group behind the competing tool Rspack. In results dated December 23, Parcel 3 alpha 5 had the fastest production build without a cache and the lowest peak memory in development on a React test project.

It was behind in updating a running page after a code change, which developers notice all day. Parcel needed 193 milliseconds, Rspack 71 and Rsbuild 66. The benchmark itself warns that it runs on varying GitHub machines and that results can be inconsistent.

## What is still missing

The alpha cannot yet generate TypeScript declaration files. Compressor plugins, custom bundler plugins and the interface for controlling Parcel from JavaScript are missing too. Babel and PostCSS no longer start automatically when their configuration files are found, so projects that need them must add them by hand.

The developers also removed scope hoisting, a technique that merges modules into one shared scope. They say this leaves fewer places for bugs.

## Why it matters for your business

Shorter builds save developer time and the cost of build servers. An alpha is still the wrong choice for a live online store or customer portal.

- **Measure on your own project.** Parcel 3 can be installed next to version 2, so both can be timed on the same code.
- **Test live updates too.** A fast full build says little about the wait after every saved change.
- **List your plugins first.** If you depend on Babel, PostCSS or type declarations, check the migration guide before you plan anything.
- **Do not switch tools for speed alone.** If your current builds take a few seconds, a migration will probably cost more than it saves.

Source: [InfoQ](https://www.infoq.com/news/2026/12/parcel-3-alpha-rust/), [Parcel](https://v3.parceljs.org/blog/v3-alpha/)
