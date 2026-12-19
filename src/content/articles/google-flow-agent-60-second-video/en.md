---
title: "Google's Flow agent now plans and edits multi-shot videos up to 60 seconds long"
description: "The redesigned Flow agent builds shot lists, narration and a Lyria soundtrack in one chat. Early access is for AI Ultra subscribers. Lyria 4 editing costs $0.10 per song via API."
cover: "/images/library/lib-creative-video-edit/cover.webp"
coverAlt: "Video editing room at a radio station"
coverCredit: "Photo: Joe Mabel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:KEXP_studio_03_-_video_editing_room.jpg"
tags: [it-news, video-production, ai, google]
date: 2026-12-19 07:13
image: /articles/google-flow-agent-60-second-video/share.jpg
---

Google has given its AI filmmaking tool Flow a redesigned agent that can plan, generate, score and edit multi-shot videos up to 60 seconds long within a single chat thread. The feature went into early access on December 15, 2026, for eligible Google AI Ultra subscribers on desktop web, according to a Google Labs blog post by product manager Anika Ahluwalia. In the same week, Google's Lyria 4 music model gained section and stem editing, with API pricing of $0.10 per song, as CineD detailed on December 18.

## From prompt to finished cut

Most AI video generators produce individual clips that users then have to assemble into a finished piece. The Flow agent takes over that assembly work. According to Google, it maps out a full shot list, including reference visuals, storyline and film style. Users can upload reference images and a logo into the chat, and the agent can draw on web research and Google Maps for real-world context.

The agent writes and generates narration across multiple shots, syncs cuts to the timing of the voiceover, and lays a background soundtrack made with Lyria underneath. Google also promises animated logos, brand marks placed "without warping" in CineD's summary, and explainer videos with kinetic text, diagrams, mockups and charts. Finished videos export in 16:9, 9:16 and 1:1 formats, covering widescreen, vertical social video and square posts.

Two working modes are available: Standard and Deep Thinking. Google's own showcase example is a 60-second product or campaign launch video.

## Targeted edits

The more practical change may be how revisions work. Google says users can make targeted fixes, such as changing the text on a title card, swapping one shot or shifting voiceover timing, without regenerating the whole video.

## Availability and cost

Early access is limited to eligible Google AI Ultra subscribers aged 18 and over, on desktop web at flow.google.com. Eligible users are enrolled automatically and can switch back to classic Flow in the settings. Google plans a wider rollout in early 2027. CineD notes that Google's US plan page lists Ultra from $99.99 per month, in more than 150 countries, with features varying by tier, platform and region.

Google states that "agent planning and code execution are included at no extra charge during the preview." Generated images and videos still consume standard Flow credits. CineD also points out that Google's post does not name the video model behind the agent.

## Lyria 4 gets editing tools

Lyria 4, Google's music model launched earlier in the week, generates 48 kHz tracks between 45 seconds and five minutes long. Before producing audio, it creates a timestamped plan of the song with sections such as intro, verse, chorus, bridge and outro, along with tempo, instrumentation and lyrics for each part.

The new editing functions, as described by CineD:

- In-painting: rewriting the lyrics or an instrumental passage inside a selected time window.
- Prompt-based stem editing for individual instrument and vocal tracks.
- Covers with new backing, and genre changes, for example from Island Pop to R&B.
- Lyric translation into English, Spanish, French, Italian, Portuguese and Japanese, with Google saying the singer's timbre, melody and cadence are kept.

Inputs can be a single stem, a hummed melody, a 5 to 20 second style clip or a voice recording, although the Gemini API currently accepts instrumental uploads only. Lyria 4 costs $0.10 per song in the Gemini API, compared with $0.08 for Lyria 3.5 and Lyria 3 Pro Preview. Every request is billed, including each editing turn, while blocked requests are not.

The model is available in Google Flow Music, the Gemini API and Google AI Studio, as a private preview in Gemini for business, as an early preview for Ultra subscribers in the Gemini app, and in YouTube Shorts through Dream Track.

## Why it matters for your business

For marketing teams and small agencies, a tool that delivers a branded 60-second video with narration, music and three aspect ratios from one conversation could replace a share of simple production work, such as product teasers and explainers. The limits matter, though: access is restricted to the most expensive consumer tier for now, credits are consumed per generation, and the planning step is free only during the preview. Companies should also check usage rights and brand guidelines before publishing AI-generated material. Developers building audio features can test Lyria 4's editing via the API, but should budget for per-turn billing, since every edit counts as a new request.

Source: [Google blog](https://blog.google/innovation-and-ai/models-and-research/google-labs/google-flow-agent-preview/), [CineD](https://www.cined.com/google-flow-agent-makes-60-second-multi-shot-videos-lyria-4-adds-song-editing/)
