---
title: "iClone 8.77 adds Voice Performer, which turns a minute of dialogue into editable facial animation"
description: "Reallusion's iClone update builds facial performances from recorded, imported or text-to-speech audio, with emotion keys, 12 styles and NVIDIA Audio2Face lip sync."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Engineer working on a 3D model at a computer"
coverCredit: "Photo: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-news, 3d-graphics, animation, ai]
date: 2026-12-09 07:05
---

Reallusion has released iClone 8.77 with a new tool called Voice Performer, which turns up to one minute of dialogue into facial animation that can be edited afterwards. CG Channel reported the release on December 3, and Digital Production followed on December 7 with a detailed walkthrough of how the feature works and what it costs.

Voice Performer runs inside iClone. It does not need a separate NVIDIA Omniverse installation or a plug-in bridge. Previewing a performance is free. Applying it to a character costs AI Points.

## From audio to a facial performance

The audio can come from a WAV or MP3 file, a microphone through iClone's Voice Recorder, or text-to-speech. Clips longer than 60 seconds are cut to the first minute. Text-to-speech uses an integrated ElevenLabs v4 service with more than 18,000 voice templates in over 30 languages, according to the release notes. Voices can be filtered by language, accent, age, gender and use case, and the language can change within a single line. Microsoft text-to-speech is supported too.

The delivery is shaped with emotion tags. There are seven presets, an Auto-Tag option and custom directions written in square brackets. Recognised tags become emotion keys on the timeline: Happy, Sad, Angry, Fearful, Disgusted, Surprised and Neutral. Each key has a weight from 0 to 100.

On top of that come twelve Performance Styles: Lively (the default), Gentle, Composed, Playful, Intense, Timid, Relaxed, Exaggerated, Stern, Neurotic, Sinister and Arrogant. Changing a style or an emotion key means running the generation again.

## Fine-tuning and lip sync

Upper and lower face strength, head rotation and how strongly the face reacts to volume can be adjusted without regenerating. There are two lip modes. Expressive gives wider mouth shapes for singing or emphatic speech. Precise uses NVIDIA Audio2Face to handle quiet consonants, breaths and fast speech. Gaze can be set to look at the camera or move freely.

A Silence option generates idle animation with its own keys and style. For shots longer than a minute, separate lines can be joined with idle sections in between. Reallusion recommends a CC5 HD facial profile on characters for the best result.

## Pricing and other changes

Applying a take costs 30 AI Points for anything up to 60 seconds. ElevenLabs speech is billed separately by character count. Until December 31, 2026, users of iClone Personal and the full version can claim 500 free AI Points. iClone 8 costs US$599 with Voice Performer included, and there is a free Personal Edition with no time limit. The software requires Windows 10 or later.

Version 8.77 also adds a Texture Brush for painting directly on a mesh or its UV layout, painted physics weights for Soft Cloth, and a list of bug fixes for FBX morphs, OBJ normals and cloth data. Animations export as FBX or USD for use in other tools.

## What it means for you

For indie game developers and animators who need many lines of dialogue, Voice Performer is a faster way to get a first facial pass that can then be adjusted by hand. The one-minute limit and per-take cost mean longer scenes need to be split into parts.

Source: [Digital Production](https://digitalproduction.com/2026/12/07/iclone-8-77-gives-dialogue-a-face-to-pull/), [CG Channel](https://www.cgchannel.com/2026/12/reallusion-releases-iclone-8-77-with-voice-performer-facial-animation/), [TechNode Global](https://technode.global/prnasia/reallusion-launches-voice-performer-evolving-audio2face-into-expressive-facial-performance/)
