---
title: "Collabora's Faith Ekstrand proposes a new Vulkan runtime for Mesa, a 'Gallium for Vulkan'"
description: "Faith Ekstrand says Mesa's Vulkan runtime is 'a mess of layering violations' and has started work on a shim layer between the API and GPU drivers."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Volunteer repairing a computer at a Linux Day event"
coverCredit: "Photo: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-news, linux, open-source, vulkan]
date: 2026-12-19 07:06
image: /articles/vulkan-runtime-mesa-proposal/share.jpg
---

Faith Ekstrand, a Mesa graphics developer at Collabora, has made the case for building a new Vulkan runtime for Mesa, the open-source graphics stack used by most Linux systems. In a blog post published on December 16, 2026, titled "Is it time to build a new Vulkan runtime?", Ekstrand proposes a common layer that would sit between Vulkan applications and the individual GPU drivers, similar to what Gallium does for OpenGL. GamingOnLinux reported on the plan on December 17. The work has started, but it is a long-term project, and nothing changes for users in the near future.

## How Mesa got here

Mesa began writing Vulkan drivers in 2015, a year before Vulkan 1.0 was released. At the time, the developers discussed whether Vulkan should become "another Gallium state tracker" and decided against it. Ekstrand gives two reasons for that decision: a mismatch between Gallium's design and Vulkan's, and the belief that Vulkan would be so low-level that there would be little left to abstract.

That second assumption has not held. Vulkan has grown much more complex over the past decade. Mesa now carries what Ekstrand calls a "significant runtime", with full implementations of Vulkan pipelines and render passes built on top of shader objects and dynamic rendering. Window system integration lives cleanly outside the drivers, older entry points are implemented in terms of newer ones, and shared helpers handle graphics state for extensions such as VK_EXT_graphics_pipeline_library.

## The problem with the current design

The trouble is how these pieces fit together. In Ekstrand's words, "the current runtime is a mess of layering violations." Drivers are "more of a club sandwich where the runtime is the bread," with each layer making assumptions about the others. Apart from the base object type and the dispatch tables, every runtime component is optional, so no code can assume a given piece is present.

Drivers still implement most entry points themselves. That blocks some useful sharing. Ekstrand's example is YCbCr format emulation, which cannot live in the runtime because "there is no way for a runtime image to contain multiple driver images." The result, as GamingOnLinux summarises it, is duplicated work across drivers and new Vulkan features that are harder to add.

## What the new runtime would look like

The proposal flips the structure so that the runtime "sits cleanly between the API and the drivers." Every exposed entry point would come from the runtime, and every object would be a runtime object backed by a driver object. Because everything passes through this shim, the runtime could adjust state on the way down to the hardware. Early versions could simply pass calls through, with real functionality added later.

Ekstrand calls the result a "Gallium for Vulkan". Gallium itself is still unsuitable, because "all the same mismatches still exist and have probably grown worse," but its role in OpenGL is the model. The post describes Gallium as "one of Mesa's greatest assets."

## A slow transition

The history of Gallium suggests how long this could take. Gallium landed in Mesa in May 2007, and Intel's Iris Gallium driver arrived in February 2019, about 12 years later. Ekstrand expects a similarly gradual shift and says existing "classic" Vulkan drivers will remain in use alongside the new design for at least 5 to 10 years. The post does not name specific drivers that would move first.

The design was presented at this year's X.Org Developer's Conference, where discussions began. Ekstrand has started the work "in earnest" and expects it to be a solo project for a while. Development will happen in public, following the example of the NVK driver, and the next blog post will cover the new runtime's design principles.

## Why it matters for your business

For companies that ship Linux desktops, handhelds or embedded devices with Mesa drivers, this is not something to plan around yet. In the long run, a shared Vulkan layer could mean faster support for new Vulkan features across vendors, fewer driver-specific bugs and better compatibility for older games and applications. Teams that maintain their own Mesa drivers or contribute upstream should follow the design discussion early, because it will shape how drivers are written for the next decade.

Source: [Collabora](https://www.collabora.com/news-and-blog/blog/2026/12/16/is-it-time-to-build-a-new-vulkan-runtime/), [GamingOnLinux](https://www.gamingonlinux.com/2026/12/faith-ekstrand-of-collabora-thinks-its-time-for-a-new-vulkan-runtime-for-gpu-drivers/)
