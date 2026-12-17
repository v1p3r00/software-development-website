---
title: "OpenAI's Skydive lets ChatGPT run a Mac by voice in real time"
description: "Skydive, launched on Monday for ChatGPT Pro and Business on macOS, can click 300 times a minute. OpenAI says tasks drop from 11 minutes to about two."
cover: "/images/library/lib-business-office-2/cover.webp"
coverAlt: "Office worker at a desk in a quiet office"
coverCredit: "Photo: Jadon Barnes xjadonx / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lone_office_worker_(Unsplash).jpg"
tags: [it-news, ai, productivity]
date: 2026-12-17 07:28
image: /articles/openai-skydive-voice-computer-use/share.jpg
---

OpenAI on Monday, 14 December, launched Skydive, a mode in the ChatGPT desktop app that lets users control their computer by talking to it. The assistant moves the cursor, types and switches between applications while the user is still describing the task. It is rolling out to eligible ChatGPT Pro and Business subscribers on macOS, according to TechSpot. Windows support is planned, but there is no date.

## How fast it is

OpenAI says Skydive is 17 times faster than its previous approach to computer use and up to 26 times faster in its fastest configuration. In that mode it can click 300 times per minute, OpenAI researcher Hanson Wang told [TechCrunch](https://techcrunch.com/2026/12/14/openais-skydive-offers-high-speed-voice-controlled-computer-use/). In one benchmark cited by OpenAI, the average time to complete a task fell from 11 minutes to about two.

The speed comes from a different design. Older computer-use agents took a screenshot, analysed it and then acted, one step at a time. Skydive instead takes a continuous video stream of the desktop and processes spoken instructions as a continuous stream of audio, TechSpot reports. Ryan Hileman of OpenAI's product and engineering team told TechCrunch that every part of the chain has to be fast: "If any one of them is slow, the entire system slows down."

In a demonstration, three OpenAI engineers used Skydive to play a number game, write an email and sketch a diagram. Other demos showed it formatting emails, navigating video footage and building an Apple Shortcuts workflow. Skydive can also draw on top of the desktop to point at buttons or explain unfamiliar software. Early testers say it still makes basic mistakes and sometimes takes complicated routes for simple jobs, TechSpot notes.

## Price, limits and safety

Ari Weinstein, who leads OpenAI's frontier interfaces team, described the feature as a "bit compute-intensive to run." The $100 per month Pro plan includes about five hours of Skydive use per week. The $200 tier doubles that. The $500 tier gives about 25 hours at standard speed, or 2.7 hours in the fastest mode.

Because Skydive works in real time, OpenAI says its usual safety checks, which look at one prompt at a time, would not work. The company built a new system: a probe inspects the model's internal activations and flags possible misbehaviour, which a second reasoning system then reviews. OpenAI says it does not keep raw screen recordings or microphone audio, but transcripts, screen summaries and action logs may be retained when safety systems flag suspicious activity.

OpenAI also presents Skydive as an accessibility tool. Hileman, who has a condition that causes severe hand pain, told TechCrunch: "I think we're entering a completely new era where we are now faster than the keyboard and mouse." The company's [announcement](https://openai.com/index/meet-skydive/) includes a video of actor and writer Danny Kurtzman editing video by voice.

## Why it matters for your business

- Voice-driven computer use could speed up repetitive desktop work such as data entry, formatting and navigating internal tools. Test it on low-risk tasks first, given the reported mistakes.
- An agent that sees the whole screen sees everything on it. Check which data may be visible during a session and what OpenAI may retain when a safety flag is raised.
- The usage caps are tight. Five hours a week on the $100 plan is enough for a trial, not for a full workday.
- Mac-only availability limits rollout in Windows-based offices for now.

Source: [TechCrunch](https://techcrunch.com/2026/12/14/openais-skydive-offers-high-speed-voice-controlled-computer-use/), [TechSpot](https://www.techspot.com/news/114962-openai-skydive-chatgpt-operate-computer-but-time-20x.html), [OpenAI](https://openai.com/index/meet-skydive/)
