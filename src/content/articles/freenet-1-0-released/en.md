---
title: "Freenet 1.0 is out: a peer-to-peer web without servers that does not promise anonymity"
description: "Users' own computers store and run the apps in the new Freenet network. Version 1.0 promises stable interfaces, but the project still calls itself experimental."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Network cables plugged into a switch"
coverCredit: "Photo: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-news, open-source, privacy]
date: 2026-12-26 07:30
image: /articles/freenet-1-0-released/share.jpg
---

The Freenet project announced version 1.0 of its peer-to-peer network on December 25. Founder Ian Clarke describes it as a decentralized replacement for the World Wide Web, on which developers can build real-time applications without servers.

The number mainly carries a promise to developers: applications already running on the network should keep working as Freenet develops. The announcement also says that "in many respects Freenet is still experimental".

## How it works

Each participating computer, called a node, contributes some bandwidth, storage and processing power. Together the nodes hold and serve the data of the applications. According to the project, capacity grows with demand, because an application with more users also has more computers that store its data.

Technically, Freenet is a global store of keys and values. The keys are small WebAssembly programs, which the project calls contracts, and the values are the state of those contracts. You usually reach the applications in an ordinary browser, through a small service running on your own computer. Native applications can use the network as well.

## What you can do on it

The project's directory, Atlas, lists more than 180 applications. Among those named in the announcement are:

- River, a group chat
- Fora, for forums and image boards
- Freebird, for short posts
- FreeHole, for encrypted file transfer
- FreeChess, for playing chess
- clover-search, a search service

There are also dozens of blogs. The network has been running for about a year, and the team spent that time fixing bugs, improving performance and learning how it behaves in practice.

## Not the old Freenet

The name can be confusing. The original Freenet, written in Java, was split off as a separate project in March 2023 and is now called Hyphanet. The new network was first developed under the name Locutus, is written in Rust and has a different architecture.

The difference matters for privacy. The project's FAQ says that "Freenet does not claim to be an anonymity system and should not be relied on as one". Anonymity could be added as a service on top of the network, but the network itself does not provide it.

## Open questions

The announcement admits that there are unsolved problems and "undoubtedly plenty of bugs we haven't discovered yet". Harmful content is one open area. The FAQ says a decentralized reputation system will deal with it, but describes this as a plan.

Freenet is run by a US nonprofit founded in 2001, which accepts donations.

## Why it matters for your business

For a company, Freenet 1.0 is something to experiment with, not a place to move a customer service. If you develop software, the promise of compatibility makes it more reasonable to build a small test application, and the project offers a tutorial and a manual.

Before using it for anything real, answer three questions: who is responsible for the data, how you would remove personal data if someone asks for it, and what happens if the network has a fault. Do not use it where a person's safety depends on staying anonymous.

Sources: [Freenet 1.0 announcement](https://freenet.org/about/news/freenet-1-0/), [Freenet FAQ](https://freenet.org/about/faq/)
