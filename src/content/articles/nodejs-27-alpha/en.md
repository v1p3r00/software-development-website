---
title: "Node.js 27 alpha opens the yearly release cycle with V8 15.6 and OpenSSL 4.1"
description: "The first Node.js 27 alphas are out for testing. The project moves to one major version a year, and version 27 becomes LTS in October 2027."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Split ergonomic keyboard used for programming"
coverCredit: "Photo: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-news, programming, javascript]
date: 2026-12-25 07:25
image: /articles/nodejs-27-alpha/share.jpg
---

The first alpha builds of Node.js 27 are available, and they mark the start of a new release schedule for the JavaScript runtime. From this version on, the project ships one major release a year instead of two. InfoQ reported on December 23 that 27.0.0-alpha.0.0.0 was the first build, followed by 27.0.0-alpha.0.4.0 on December 17.

## One version a year, always with long-term support

Until now, only even-numbered Node.js versions received long-term support (LTS). The project says odd-numbered releases saw minimal adoption and confused newcomers, while maintaining four or five active lines at once had become hard for a largely volunteer team.

Under the new rules every major version becomes LTS. Each one goes through three stages:

- Alpha, from October to March, when breaking changes are still allowed
- Current, from April to October, for stabilization
- LTS, for 30 months with security fixes

Node.js 27.0.0 is due in April 2027, LTS status in October 2027 and end of life in April 2030. The version number now matches the calendar year of the first stable release. The project notes that the dates may still change.

## What is new in the code

The V8 engine moves from 14.6 to 15.6. New JavaScript features enabled by default include `Math.sumPrecise()`, `Iterator.zip()` and `Iterator.prototype.join()`. The `import defer` syntax, which loads a module but delays running it until it is first used, sits behind a flag.

The bundled OpenSSL sources were upgraded to 4.1.0, and later alphas use 4.1.1. Support for OpenSSL engines and the bundled FIPS provider build have been removed.

## Changes that can break applications

- **Serialization:** `v8.serialize()`, `structuredClone()` and `postMessage()` use a new data format. Node.js 27 reads data from older versions, but older versions cannot read data written by 27.
- **Memory:** without `--max-old-space-size`, the default limit of the old generation is half of the physical memory or container limit, kept between 256 MB and 4 GB.
- **Old modules:** the `domain` module now triggers a runtime deprecation warning.
- **Randomness:** `Math.random()` returns different sequences for the same `--random-seed`.

There was also a practical hiccup. Some version managers treated the first alpha as `latest`, so users could end up with a test build. By November 18, several of these tools had changed their handling, according to the author of the GitHub issue.

## Why it matters for your business

Alpha builds are not meant for production. If your company runs Node.js servers, stay on a supported LTS line. If that is version 26, make sure you have at least 26.15.1, which fixes a [critical JSON.parse flaw](/articles/nodejs-26-json-parse-rce/).

Teams that maintain libraries should add the alpha to their automated tests now, because the project wants to hear about problems before April. Teams that store serialized data in a cache or queue should plan the upgrade so that old and new servers do not share it by accident.

Sources: [InfoQ](https://www.infoq.com/news/2026/12/node-27-alpha/), [Node.js](https://nodejs.org/en/blog/announcements/evolving-the-nodejs-release-schedule)
