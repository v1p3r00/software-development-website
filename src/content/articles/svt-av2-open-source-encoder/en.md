---
title: "SVT-AV2, the first open-source AV2 encoder, opens for early testing"
description: "An early SVT-AV2 release, v0.1-rc2, is out under the AOMedia umbrella. It targets streaming, video calls and still images but still lacks key features."
cover: "/images/library/lib-creative-video-edit-2/cover.webp"
coverAlt: "Film students editing at their workstations"
coverCredit: "Photo: Faculty of Dramatic Arts in Belgrade / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Editing_Department_of_Faculty_of_Dramatic_Arts_in_Belgrade,_students_work_(1).jpg"
tags: [it-news, video-production, open-source, video-codecs]
date: 2026-12-21 07:27
image: /articles/svt-av2-open-source-encoder/share.jpg
---

The open-source SVT-AV2 video encoder is now available in an early form for anyone who wants to test it, Phoronix reported on Saturday, 19 December. The project follows the SVT-AV1 encoder and is being built as a formal Alliance for Open Media (AOMedia) project, with Intel among the companies behind it. The current version is tagged v0.1-rc2, and the code is public in the AOMediaCodec organisation on GitHub.

AV2 is the successor to AV1, the royalty-free video format backed by AOMedia members. Version 1.0 of the AV2 specification was released earlier in 2026. Development of SVT-AV2 started a few months before this first public release, according to Phoronix.

## What the encoder offers today

SVT-AV2 is aimed at the same broad set of uses as its predecessor. Phoronix lists video on demand, real-time communication such as video calls, live streaming and still images as the target workloads. The release includes a command-line encoder called `svtav2`, which is the easiest way to try the code on a desktop or server.

The software is licensed under BSD-3-Clause-Clear. That is a permissive licence, so companies can build the encoder into their own products and services, including commercial ones, as long as they keep the licence notices.

## What is still missing

The project is clearly at an early stage. Phoronix lists several features that are not yet implemented:

- film grain synthesis
- HDR metadata
- color description signalling
- resize and reference scaling
- switch frames
- lossless coding
- segmentation

Several of these matter for real production work. HDR metadata and colour signalling are needed for most modern streaming catalogues, and film grain synthesis is one of the tools that lets encoders save bitrate on grainy cinema footage. Until they land, SVT-AV2 is best treated as a test bed and a way to start measuring the new format, not as a tool for shipping video.

## Why SVT matters

The SVT family has a track record. SVT-AV1, which also started as an Intel-led project, grew into one of the most widely used AV1 encoders and is now maintained under AOMedia. It is known for scaling well across many CPU cores, which made it popular for server-side encoding. A similar path for SVT-AV2 would give AV2 a free, production-grade encoder early in the format's life, which tends to speed up adoption by streaming services and tools.

Phoronix founder Michael Larabel says he plans to benchmark SVT-AV2 as it matures, in the same way he has tracked SVT-AV1 performance over the years. Those numbers will be the first independent look at how fast the encoder is and how its output compares with AV1.

## Why it matters for your business

- Teams that run video platforms, e-learning sites or video conferencing can start early experiments with AV2 now, at no licence cost, and build test pipelines before the format reaches browsers and devices at scale.
- Do not plan production rollouts yet. The missing HDR and colour features alone rule out most commercial catalogues for the moment.
- Encoding cost is the main question for any new codec. Watch the upcoming benchmarks, because AV2's compression gains only pay off if the encoding time and hardware bill stay acceptable.
- The permissive BSD licence keeps legal review simple if you later want to ship the encoder inside a product.

Source: [Phoronix](https://www.phoronix.com/news/SVT-AV2-Available), [SVT-AV2 on GitHub](https://github.com/AOMediaCodec/SVT-AV2)
