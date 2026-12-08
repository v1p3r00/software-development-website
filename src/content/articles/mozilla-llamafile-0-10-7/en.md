---
title: "Mozilla releases Llamafile 0.10.7 after three months"
description: "Llamafile packs a language model into a single executable file."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, open-source, ai]
date: 2026-12-05 14:15
---

Mozilla has released Llamafile 0.10.7, the first update to its single-file AI model runner since September. Phoronix reported the release on 5 December 2026, noting that it ends a three-month gap between versions.

## What Llamafile is

Llamafile packs a large language model and the software needed to run it into one executable file. It combines llama.cpp, the popular open-source inference engine, with Cosmopolitan Libc, a library that lets the same binary run on most operating systems and processor architectures without installation. The project started as a Mozilla Builders project and is now maintained by Mozilla.ai, which rebuilt it from version 0.10.0 with a new build system meant to keep it closer to recent llama.cpp releases.

## What is new in 0.10.7

According to FOSSWire's summary of the release, the main change is a move to a much newer llama.cpp base. That brings the upstream engine's recent work on model support and performance into Llamafile, which had fallen behind during the three-month pause.

The release also adds support for decision models in both the command-line and chat modes, and server improvements. The bundled speech-to-text component, Transcribe.cpp, is updated to version 0.4.1. Earlier in the 0.10 series, Mozilla.ai had added a Transcribefile tool built on Transcribe.cpp. Windows users get fixes, and the documentation has been reworked for new users and developers.

## Agentfile

The most forward-looking part of the release is Agentfile, a very early command-line agent. It is built on Agent.cpp, a separate Mozilla.ai project for local agents written in C++, which focuses on small language models running on llama.cpp. Davide Eynard of Mozilla.ai is developing it. The idea follows the same pattern as Llamafile itself: a self-contained tool that runs on the user's own machine instead of calling a cloud service.

## Why it matters

Llamafile competes for the same users as other local AI tools such as Ollama and LM Studio. Llamafile's selling point is that a model can be shared as a single file that runs almost anywhere. Its value depends on staying close to llama.cpp, which moves quickly, so a long gap between releases means missing newer models. With 0.10.7 the project is back in step, and Agentfile hints at where Mozilla.ai wants to take it next.

Also reported by [FOSSWire](https://fosswire.org/news/mozilla-ships-llamafile-0107-with-newer-llamacpp-base-and-ea).

Source: [Phoronix](https://www.phoronix.com/news/Llamafile-0.10.7), 5 December 2026
