---
title: "Freenet 1.0 launches as a server-free network written in Rust, without a promise of anonymity"
description: "Ian Clarke's rebuilt peer-to-peer network hosts chats, forums and games on its users' computers. The project warns that it cannot be relied on for anonymity."
cover: "/images/library/lib-network-router/cover.webp"
coverAlt: "Wi-Fi router with external antennas"
coverCredit: "Photo: Dinkun Chen / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_Wi-Fi_ROUTER_TUF_6500.jpg"
tags: [it-news, open-source]
date: 2027-01-01 07:12
image: /articles/freenet-1-0-rust-rewrite/share.jpg
---

Freenet 1.0, a network that runs apps on its users' computers in place of central servers, was released on December 25, 2026. Founder Ian Clarke started the original Freenet in 1999. The new version is a complete rebuild in the Rust language, and it gives up the promise that made the old one known. It does not guarantee anonymity.

The project says so itself. According to gHacks, its FAQ states that Freenet does not claim to be an anonymity system and should not be relied on as one.

## How it works

Each user runs a program called a peer, which contributes some bandwidth, storage and computing power. Together the peers host every app on the network. When an app becomes popular, more peers hold its data, so capacity is meant to grow with demand.

Peers are available for Windows, macOS and Linux. There is no mobile app yet. A browser version lets people look around without installing anything, but it runs on a peer hosted by the project, which also keeps the user's keys until they install a peer of their own.

## What is already there

More than 180 apps and sites are listed in Atlas, a directory that itself runs on Freenet. Examples include:

- **River**, the project's official group chat
- **Fora**, for forums and imageboards
- **Freebird**, a microblogging service
- **FreeHole**, for sending encrypted files
- **FreeChess**, **FreePlace** and **VoxRedux**, which offer chess, a shared pixel canvas and a shared 3D world

Version 1.0 comes with a commitment to backward compatibility for apps, so developers can expect their work to keep running after updates. Peers update themselves, and older versions stop working over time. Telemetry is off by default. The project still calls the network experimental and expects undiscovered bugs.

## Two projects with one history

Clarke began the first Freenet at the University of Edinburgh as a system for publishing and reading anonymously. That software was written in Java. In March 2023 it was split off and has continued under the name Hyphanet, while the new Rust project took over the Freenet name. Old articles and guides about Freenet therefore describe a different program.

In the new network, requests pass through a chain of peers, and no single one sees the whole path. gHacks compares this with Tor and I2P but stresses that it follows from how routing works and is not a guarantee. Apps can add stronger protection on top.

## What it means for you

A decentralized service has no single server that can be switched off or that holds everyone's data. The same structure makes it harder to remove harmful content or to recover an account after losing a key.

If you want to try Freenet, the browser version is the simplest start. Use it for conversations that could become public without harm. Back up your keys once you install a peer, and check how much bandwidth and disk space it uses.

People who need anonymity for their safety, such as journalists' sources, should not choose Freenet 1.0 for that purpose. The project's own FAQ advises against relying on it.

Source: [gHacks](https://www.ghacks.net/2026/12/27/freenet-1-0-decentralized-web-apps-anonymity/)
