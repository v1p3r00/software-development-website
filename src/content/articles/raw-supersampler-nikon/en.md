---
title: "RAW Supersampler shrinks Nikon raw video files"
description: "The $149 macOS app recompresses N-RAW and R3D NE footage and cut one ZR test clip by 75 percent."
cover: "/images/library/lib-creative-video-edit-2/cover.webp"
coverAlt: "Film students editing at their workstations"
coverCredit: "Photo: Faculty of Dramatic Arts in Belgrade / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Editing_Department_of_Faculty_of_Dramatic_Arts_in_Belgrade,_students_work_(1).jpg"
tags: [it-news, creative-tools, video-production, apps]
date: 2026-09-30 16:15
---

A new macOS application called RAW Supersampler shrinks raw video files from several Nikon cameras while keeping them in a native raw format. It works with Nikon's NEV and R3D-NE files and can output smaller full-sensor 6K or 4K UHD clips. CineD reported on the app on 30 September 2026.

## How it works

Most tools that make raw footage smaller convert it into an intermediate codec such as ProRes, which loses the flexibility of raw grading. RAW Supersampler instead works directly on the Bayer sensor data. It does not debayer or crop the image, but recompresses and supersamples the raw data and writes a new raw file that editing software can open in the usual way.

The app offers four variable bitrate profiles: CQ0 Maximum Quality, CQ3 Normal, CQ5 Light and CQ9 Extra Light. Output can be full-sensor 6K or 4K UHD, with Full HD available for selected workflows.

## Supported cameras and file sizes

RAW Supersampler supports the Nikon ZR, Z9, Z8 and Z6 III. In the developers' own tests, Nikon ZR 6K R3D-NE footage converted to 4K UHD with the CQ5 Light profile showed a 75 percent smaller raw video payload. The developers say reductions of up to 94 percent are possible with certain settings. CineD points out that these figures refer to the raw video data, not to the total size of the finished file.

The app keeps metadata such as ISO, white balance, colour data, Nikon lens corrections and timecode where available. Original PCM audio is kept, and 32-bit float audio from the ZR stays 32-bit float. Files can be converted one by one or as whole folders, with an option to keep the folder structure.

## Speed, price and platforms

The app uses GPU acceleration through Metal as well as CPU and NEON code paths. CineD shows a conversion speed example above 100 frames per second. RAW Supersampler runs on macOS 13 or later and is available on the Apple App Store. It can be downloaded and tested for free, and a lifetime unlock costs $149 or €159. A Windows version is planned, without a date. The app is independently developed and not affiliated with Nikon or RED Digital Cinema.

## Why it matters

Nikon's raw video formats, including R3D-NE that came after Nikon bought RED, produce very large files. For filmmakers who shoot a lot of raw footage, storage and transfer costs add up quickly. A tool that cuts file sizes while keeping a raw workflow can make these cameras easier to use on long projects.

Source: [CineD](https://www.cined.com/raw-supersampler-aims-to-reduce-nikon-raw-file-sizes-while-keeping-a-native-raw-workflow/), 30 September 2026
