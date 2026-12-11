---
title: "Developer connects Claude to a 100-dollar drone"
description: "Oleksandr Gorpynich asked Claude to fly the drone and find a picture on a wall."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Program code on a computer monitor"
coverCredit: "Photo: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [ai-news, developer-tools]
date: 2026-12-11 10:00
image: /articles/claude-flies-100-dollar-drone/share.jpg
---

A developer has connected Anthropic's AI model Claude to a cheap consumer drone and asked it to fly around a room and find a picture on a wall. Oleksandr Gorpynich described the experiment in a blog post on 5 December, calling it "a rudimentary proof of concept".

## The setup

Gorpynich used a Ryze Tello, a drone that costs about 100 dollars. It has a forward-facing camera and a height sensor underneath, but no sensors to detect obstacles.

Claude did not send commands to the drone directly. Instead, it made tool calls through a control harness that checked each proposed move:

- A depth model, Depth Anything V2, turned each camera frame into distances in metres.
- A collision guard rejected any move that would end less than 0.35 metres from an object it could see.
- A frame matcher checked whether the task was done.
- The harness logged every step.

The drone received commands over Wi-Fi and streamed video at 960 by 720 pixels and 30 frames per second.

## The task

Claude had to take off, look around the room and move until a reference picture was centred in the camera view, then stay in the air and report that it had found it. "The prompt is short on purpose. I wanted to see what Claude can do mostly by itself," Gorpynich wrote. Claude did not see an overview of the room.

## Slow but working

Each step took about nine seconds. About half a second went on taking the picture, a tenth of a second on the depth model and about 5.6 seconds on Claude's response. The drone needed another two to three seconds to move. "The model's thinking time is most of it," Gorpynich wrote. He suggested a specialised model, a faster provider or running a model locally to cut the delay.

He published two videos of the flights on his blog. He concludes that the experiment shows "that frontier models today could probably do something like this."

https://www.youtube.com/watch?v=37oPKedHoZQ

## Why it matters

The project is small, but it shows how general AI models can control physical devices when a safety layer sits between the model and the hardware. The collision guard is the key part: the model proposes, and simple, predictable code decides what is allowed.

Gorpynich's original write-up: [blog post](https://oleksgorpynich.com/blog/claude-drone).

Source: [AI.info](https://ai.info/news/claude-100-dollar-drone-picture-finding-test), 7 December 2026
