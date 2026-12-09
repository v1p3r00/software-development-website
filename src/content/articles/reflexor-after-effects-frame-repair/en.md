---
title: "RE:Flexor for After Effects rebuilds broken frames and morphs between two camera angles"
description: "RE:Vision Effects' new After Effects plug-in, in open beta, repairs bad frames from neighbouring ones and builds in-between views from two synced cameras."
cover: "/images/library/lib-creative-video-edit/cover.webp"
coverAlt: "Video editing room at a radio station"
coverCredit: "Photo: Joe Mabel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:KEXP_studio_03_-_video_editing_room.jpg"
tags: [it-news, video-production, after-effects, vfx]
date: 2026-12-09 07:04
---

RE:Vision Effects, the company behind the RE:Flex morphing tools and the Twixtor retiming plug-in, has released RE:Flexor, a new Adobe After Effects plug-in that creates new frames from existing footage. Version 1.0.0A is in open beta, and Digital Production published a detailed look at it on December 8. RE:Vision developer Pierre Jasmin confirmed the standalone price of US$249.95 in an announcement on November 24.

The plug-in has two main jobs. It fixes damaged frames inside a single shot, and it builds a new, in-between camera angle from two cameras that recorded the same moment.

## Cut Morph and View Morph

**Cut Morph** bridges a gap within one clip. It is aimed at missing, duplicated and flash frames, brief shutter artefacts, camera jolts and objects that pass in front of the lens for a moment. An automatic analysis helps find the bad frames. When the edit skips ahead, Cut Morph can remap the audio to match, and when it changes view, it can dissolve between audio tracks.

**View Morph** creates an intermediate angle from two synchronised cameras. The user places points on matching features in both images to guide the result. In Digital Production's example, the shots were first matched with RE:Vision's RE:Match Color to remove an exposure difference.

Other features include:

- Keeping selected parts of a shot at their original speed while compressing the footage between them.
- Stylised transitions, starting with Spin, Streaks and Swirls.
- Point-guided matching that also works on images that look quite different, for both video and still images.
- Special handling for faces. The developer recommends matching mouth and eye states at the start and end of a transition.
- Joining short AI-generated video clips with interpolation. The tool does not extend the clips itself.

## Limits and licensing

RE:Flexor rebuilds frames from their neighbours, so it cannot recover detail that was never captured. As Digital Production puts it, "The original detail lost to defocus is still lost." The article does not give GPU requirements or benchmarks.

The plug-in runs in After Effects on macOS and Windows. The release notes list support for all After Effects versions within the host's own requirements. Other host applications are planned. A trial version renders with a watermark.

RE:Flexor is included for owners of RE:Flex V6 and of the Effections Plus Max bundle from version 2611. Interactive and render-only licences are sold, both in floating and fixed versions. A render-only licence works with Adobe's command-line renderer aerender, while the After Effects Render Queue still needs an interactive seat. Educational and volume discounts are available on request.

## What it means for you

For editors and compositors, RE:Flexor targets a common, tedious job: cleaning up a few bad frames or hiding a jump cut without reshooting. View Morph adds an option for multi-camera shoots where a cut between angles looks too abrupt. RE:Flex V6 owners can try it at no extra cost, and anyone else can test the watermarked trial during the beta.

Source: [Digital Production](https://digitalproduction.com/2026/12/08/reflexor-after-effects-frame-repair-view-morph/), [Toolfarm: RE:Flex](https://www.toolfarm.com/?p=5664)
