---
title: "Zed moves its GPU-accelerated Rust UI framework GPUI into its own repository under Apache 2.0"
description: "The team behind the Zed code editor has split GPUI out of the editor's codebase, published a new crates.io release and opened talks on shared stewardship."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, open-source, programming]
date: 2026-12-11 07:10
image: /articles/zed-splits-out-gpui/share.jpg
---

Zed Industries, the company behind the Zed code editor, has moved GPUI, the Rust user interface framework that draws every pixel of the editor, out of the Zed codebase and into a standalone Git repository. Co-founder Nathan Sobo announced the change on the Zed blog on Wednesday, 9 December, together with a new GPUI release on crates.io published from the new repository. The framework is licensed under Apache 2.0.

Until now GPUI lived inside the main Zed repository. Developers who wanted to use it in their own applications had to pull it from there and follow changes that were mostly driven by the editor's needs. The new home is github.com/zed-industries/gpui, and documentation plus a showcase of applications built with the framework are at gpui.rs.

## What GPUI is

GPUI is a GPU-accelerated UI framework written in Rust. Sobo describes it as organizing an application much like a game engine, feeding data to GPU shaders instead of relying on a traditional widget toolkit. He and co-founder Antonio built it from scratch for Zed, and the editor has rendered its whole interface with it from the start.

According to Phoronix, which reported the split the same day, GPUI was already used outside Zed before this move. Open source projects built on it include GitComet, OpenLogi and Quiet.md. Zed's own newer product, Delta, also runs on GPUI.

## Why Zed split it out

Sobo gives three reasons. First, Delta needed more from the framework than the editor did. Its web experience required porting GPUI to WebAssembly, so that the same Rust code can run in a browser tab. Second, more teams are choosing Rust for application development, and Sobo argues that AI coding agents have lowered the language's learning curve because they now write Rust well. Third, outside developers kept asking for a separate repository. "The more people build on GPUI, the more often we hear the same request," Sobo wrote.

A dedicated repository makes it easier to depend on GPUI, to follow its history and to contribute without wading through editor code. Zed and Delta now consume GPUI from the new repository in the same way any other application does. The repository also ships an AGENTS.md file and skills meant for coding agents.

## How the project will be run

Zed keeps control of GPUI's core and holds merge rights, since its own products depend on the framework every day. Bug fixes, documentation, examples and performance work backed by benchmarks are welcome at any time. New core features should start as a discussion before anyone puts in large amounts of work. Libraries built on top of GPUI, such as component kits, charts and themes, can live in their authors' own repositories, and Zed plans to feature them on gpui.rs.

Sobo also signalled that the current setup is not meant to be permanent. "I don't want Zed to be the only steward of GPUI forever," he wrote. Zed has started talks with companies adopting GPUI about sharing responsibility for it. His reasoning: "The people best placed to look after a framework are the ones whose own apps break when it breaks."

Zed also plans to open the internal collaboration infrastructure it built for its own work to public projects, under delta.dev.

## Why it matters for your business

For teams building desktop software in Rust, the choice of UI toolkit is still limited, and GPUI has been tied to one product so far. A standalone, Apache-licensed repository with its own releases makes it a more realistic option for commercial applications, and the stated plan to share stewardship with other adopters lowers the risk of depending on a single company. The framework is still young, though, and Zed reserves the right to steer its core, so companies should check API stability and the release cadence before committing a product to it.

Source: [Zed blog](https://zed.dev/blog/gpui-own-repository), [Phoronix](https://www.phoronix.com/news/Zed-Splits-Out-GPUI)
