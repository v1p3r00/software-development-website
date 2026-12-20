---
title: "Grok Build gives its cloud coding agents virtual Macs with Xcode to build iPhone apps"
description: "SpaceX's Grok Build, formerly Cursor, now runs cloud agents on macOS VMs with Xcode and the iOS Simulator, in a beta at no extra cost."
cover: "/images/library/lib-hw-mac-mini/cover.webp"
coverAlt: "Apple Mac mini desktop computer"
coverCredit: "Photo: Seasider53 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Mac_mini_2024_(cropped).jpg"
tags: [it-news, ai, developer-tools, grok-build]
date: 2026-12-20 07:33
image: /articles/grok-build-virtual-mac-xcode/share.jpg
---

Grok Build, the AI coding tool that SpaceX renamed from Cursor in November, now lets its cloud agents work on their own virtual Macs. The company announced on December 17, 2026, that Cloud Agents can run on macOS in beta, with each agent getting a dedicated macOS virtual machine with Xcode and the iOS Simulator preinstalled. That means agents can build, run and test iPhone apps without a developer's own Mac being switched on, 9to5Mac reported.

## How the macOS agents work

According to 9to5Mac, each agent gets a virtual Mac running macOS Tahoe on Apple silicon. The agent can make a change, run the app in the iOS Simulator and check whether the fix works. When it opens a pull request, it attaches screenshots and a screen recording, so a human reviewer can see the result without building the app locally.

Grok's announcement says Simulator runs need no Apple account and no code signing. The same environment also covers iPadOS and watchOS development, and 9to5Mac adds that native Mac apps are supported as well.

9to5Mac gives a simple example. If the on-screen keyboard covers a Save button in an app, a developer can ask Grok Build to fix it from an iPhone, while the Mac at home stays off. The developer can also take control of the virtual Mac through remote desktop, test the app by hand and then hand it back to the agent for another pass.

## Android and other triggers

The update is not only about Apple platforms. Grok says its Linux Cloud Agents can now run full Android emulators through nested virtualization with hardware acceleration. The same nested virtualization also supports QEMU, Firecracker microVMs and Kata Containers.

Work can be started in several ways: from a Project on a phone, by mentioning @Build in a Slack thread or a Linear issue, or from a GitHub issue. To use the new features, developers choose macOS in the agent window for iOS work, or turn on nested virtualization in their Linux environment for Android.

## Price and availability

"Mobile development in Grok Build is available to all users today, in beta," the company says. 9to5Mac quotes SpaceX as saying "macOS is available at no extra cost" during the beta, on plans that include Cloud Agents. Grok's page mentions that a mobile development guide covers the beta limits, but it does not list them, and no Xcode version or hardware details were given.

## Why it matters for your business

Building and testing iOS apps has always required Mac hardware, which makes it hard to run AI agents for mobile work in the cloud. Hosted macOS machines with Xcode remove that step for teams using Grok Build, and the screenshots and recordings attached to pull requests make agent changes easier to review. Companies should still check how source code and credentials are handled in these virtual machines, keep human review of agent pull requests, and watch for pricing once the beta ends. Signed builds for TestFlight or the App Store are not mentioned in the announcement, so release pipelines will likely stay where they are for now.

Source: [9to5Mac](https://9to5mac.com/2026/12/19/grok-build-virtual-mac-iphone-apps/), [Grok](https://grok.com/news/grok-build-adds-mac-vms)
