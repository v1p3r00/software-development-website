---
title: "Expo team previews Exact, a Rust-based app framework written with AI agents in mind"
description: "Exact builds native apps for phones, desktops and the web from one source. It is open source under the MIT license and still an early preview."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Developers working on laptops at a hackathon"
coverCredit: "Photo: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-news, programming, app-development]
date: 2026-12-25 07:24
image: /articles/exact-framework-expo-team/share.jpg
---

The team behind Expo, the popular toolkit for React Native, is working on a new way to build apps for several platforms from one source. It is called Exact, its runtime is written in Rust, and it comes with its own language that AI coding agents are meant to write and debug. InfoQ described the project on December 23. It is still in preview.

## A new language called Contract

Exact does not use React Native or the Expo SDK. The interface, data schemas, queries and synced writes are described in Contract, a strongly typed language based on indentation. Contract is compiled into a plan that the Rust runtime executes.

The language is limited on purpose. The project sums it up as "no recursive loops, no hidden effect chains, no re-render cliffs." App logic can be written in TypeScript, in Rust or in a mix of both. TypeScript is recommended for ordinary code, Rust for performance-critical parts.

The framework then draws the app with the tools of each system: UIKit on iOS, AppKit on macOS, native controls on Android and ordinary DOM and CSS on the web, where the runtime is about 20 KB.

## Built for agents

InfoQ quotes the project as calling Exact "agent native". In practice this means three things:

- Compiler errors explain the correct syntax when it is needed, so an agent does not have to load a long manual first.
- Built-in tools let an agent inspect the interface tree, the layout, the origin of each element and screenshots.
- Agents can operate and check a running app from outside through its accessibility tree.

## Not ready for large apps

The project's GitHub page says that Exact is "pre-1.0 and changes daily." There is no packaged release and no guarantee that the programming interfaces stay the same. React Native and Flutter plugins do not work with it.

According to InfoQ, iOS, macOS and the web are the most mature targets. Android, Windows and the terminal are ready to try, and Linux is in progress. The README itself rates Linux as working and Windows as early, so the state of each platform is worth checking before a test.

A Reddit user named hydromoll reported moving an existing React Native app with 10 features to Exact with an AI agent. The result was about 8,600 lines of Contract and TypeScript. The same user warned against using it for large production apps because of its alpha state and small visual bugs.

## Why it matters for your business

If you have an app built with Expo or React Native, nothing changes for now. Exact is a separate project, and moving to it means rewriting the interface.

For a new business app it is too early as well, since updates can break existing code. It is worth following if your developers already rely on AI agents, because it shows a tool designed around how agents work. The code is available under the MIT license, so a small internal trial costs only time.

Sources: [InfoQ](https://www.infoq.com/news/2026/12/exact-cross-platform-apps/), [GitHub](https://github.com/expo/exact)
