---
title: "Firmware hack gives the Sigma fp open-gate 3K raw recording"
description: "The free experimental mod records 3000 x 2000 CinemaDNG at 24 fps in 12-bit to an external SSD."
cover: "/images/library/lib-creative-camera/cover.webp"
coverAlt: "Full-frame mirrorless camera body"
coverCredit: "Photo: Franz van Duns / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Sony_Alpha_7R_IV_elevated_front_view_of_camera_body_with_exposed_sensor.jpg"
tags: [it-news, creative-tools, cameras, reverse-engineering]
date: 2026-09-30 13:45
---

An experimental firmware hack lets the Sigma fp record 3K raw video from the full area of its sensor. The mod adds a 3K option that records 3000 x 2000 CinemaDNG at 24 fps in 12-bit, using the whole 3:2 sensor instead of the usual 16:9 window. CineD reported on it on 30 September 2026.

## What the hack does

The modification comes from a developer named Vitaly Li, who shared it in a Sigma fp user group on Facebook. It adds a 3K entry to the camera's Quick Set menu. Footage cannot be written to the SD card, so the camera has to record to an external SSD. A user reported about 18 minutes of recording time and a possible pink first frame in each clip. The build has only been tested on firmware version 5.02.

Li is clear about the status. The hack is to be used at the user's own risk, and the work is still in progress.

## How it runs

Installation copies two files to the root of the SD card. Based on the documentation of fpSup, an open-source Sigma fp project on GitHub, the code runs from RAM through an AutoRun.txt file and nothing is written to the camera's flash memory. Deleting the file and starting the camera cold with the battery removed returns it to stock.

The [fpSup project](https://github.com/ijigen/fpSup) also offers its own open-gate build called OG3K, currently in alpha. According to CineD, it stores 3024 x 2010 raw with a 3008 x 2000 DNG crop, offers 8, 10 and 12-bit CinemaDNG and lists frame rates from 23.976 to 100 fps. The Super35 crop must be off to record, and only 25p with a 180 degree shutter has been checked frame by frame.

## Why it matters

The Sigma fp, launched in 2019, is one of the smallest full-frame cameras that records CinemaDNG raw. Its sensor has a 3:2 shape, but officially the camera only records a 16:9 area in video. Open-gate recording uses the full height of the sensor, which gives filmmakers room to reframe in post, crop for vertical video or use anamorphic lenses.

Open gate has become common on newer cinema and hybrid cameras. Bringing it to the fp through a community hack gives a seven-year-old camera a feature that its maker never added. Owners should keep in mind that unofficial firmware changes can cause errors and that the results have not been fully tested.

Source: [CineD](https://www.cined.com/sigma-fp-open-gate-hack-3k-32-cinemadng-12-bit-raw-full-sensor-readout/), 30 September 2026
