---
title: "Vegas Pro 2027.0.2 speeds up GPU exports and fixes stuttering MP4 files"
description: "The second maintenance update from Boris FX repairs H.264 and AV1 export faults and several crashes. Files made with the two earlier versions deserve a check."
cover: "/images/library/lib-creative-video-edit-2/cover.webp"
coverAlt: "Film students editing at their workstations"
coverCredit: "Photo: Faculty of Dramatic Arts in Belgrade / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Editing_Department_of_Faculty_of_Dramatic_Arts_in_Belgrade,_students_work_(1).jpg"
tags: [it-news, video-production, video-editing, software-update]
date: 2026-12-29 07:01
image: /articles/vegas-pro-2027-0-2/share.jpg
---

Boris FX has released Vegas Pro 2027.0.2 for Windows, the second maintenance update for the 2027 version of its video editor. CineD reported on it on December 27, 2026. The update shortens exports that use the graphics card and fixes a fault that made some finished MP4 videos stutter.

## Check your older MP4 exports

The most important repair concerns finished files. In some H.264 MP4 exports the frames were stored in the wrong order, and certain players showed this as stuttering. The same file could look fine in one program and jump in another.

CineD recommends checking files exported with 2027.0.0 or 2027.0.1 in more than one player. If a client has already received such a video, it is worth opening it again and exporting it with the new version if needed.

## Faster exports, without an official figure

Boris FX says it removed unnecessary data transfers when exporting with the graphics card. It gave no number for the gain.

One user reported that a project just under 11 minutes long rendered in 10 minutes 47 seconds instead of 16 minutes 17 seconds. The computer had an Nvidia RTX 5090. The report does not say which export settings were used. CineD stresses that this is a single, unverified result, so your own times may look very different.

## Other fixes

- **AV1:** 10-bit and 12-bit 4K files that could not be played are fixed, along with missing or black frames in high-resolution files. AMD encoding no longer leads to wrong size and aspect ratio readings.
- **Preview:** With Nvidia hardware decoding, some H.264 and HEVC clips showed black frames when jumping along the timeline. That is resolved.
- **Audio:** VST3 plug-ins are scanned faster, and a short freeze when editing audio events with VST effects is gone.
- **Effects:** Repairs cover video stabilization, colour shifts in nested 32-bit projects and Neat Video processing only the first frame.
- **Work in batches:** The Batch Render script works again.

Several crashes and timeline problems were fixed as well.

## Extra care with Neat Video

The noise reduction plug-in Neat Video has had its own trouble with the 2027 version. Digital Production reported on December 17 that the combination could crash or quietly produce a bad render. The plug-in's developer released version 6.1.6 as a temporary workaround and recommended it to Vegas Pro 2027 users.

If you use both, update both, then compare a short new export with the original footage. The reports do not say whether 2027.0.2 makes the workaround unnecessary.

## Price and availability

The update is available through Boris FX Hub. It is included with an active subscription or an upgrade and support plan. At the October 2026 launch, Vegas Pro cost $17.95 a month, $99.95 a year or $219.95 as a perpetual licence. The Plus and Ultimate editions cost more. There is a 15-day free trial.

## Why it matters for your business

A faulty export can reach a customer without anyone noticing, because it may play correctly on the editor's own computer. Make a simple rule: open every final video in two different players and on a phone before you send it.

Do not update in the middle of an urgent job. Finish it, save a copy of the project, install the new version and run one test export. Write down which program version made each delivered file, so you can find the affected ones if another fault appears.

Sources: [CineD](https://www.cined.com/vegas-pro-2027-0-2-released-faster-gpu-exports-smoother-mp4-playback/), [Digital Production](https://digitalproduction.com/2026/12/17/neat-video-6-1-6-works-around-a-vegas-pro-2027-issue/)
