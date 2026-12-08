---
title: "GNOME app Moose for local AI reaches version 1.0"
description: "It is built on GTK and libadwaita and runs models through Ollama."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Volunteer repairing a computer at a Linux Day event"
coverCredit: "Photo: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-news, linux, open-source, ai]
date: 2026-12-06 13:15
---

Moose, a GNOME chat app for local and cloud AI models, has reached version 1.0, Phoronix reported on 6 December. The app is built on GTK and libadwaita, so it fits the look of the GNOME desktop, and it runs local models through Ollama. It is distributed as a free Flatpak on Flathub for x86_64 and ARM64 Linux.

## Local first, cloud optional

Moose can download and run models on the user's own computer through Ollama, either a copy that Moose manages inside its Flatpak or an existing Ollama installation. Models can also be downloaded from Hugging Face. Users who want larger models can connect cloud services such as OpenRouter, Mistral AI or DeepSeek with their own API key. A "Local Only" mode keeps all processing on the computer and turns off the web tools. Chats, drafts and files are stored locally.

## What's new in 1.0

The biggest addition is image work. According to the release notes, "You can now create, edit and enlarge images right on your computer," using models that are downloaded to the machine. Moose can also "pull text out of photos and scanned PDFs on your device," using local text recognition, and vision models can answer questions about photos.

Organisation has improved as well: users can "Drag chats into folders, browse a tidier sidebar and customize shortcuts in Preferences." The web search and calculator tools now work with more cloud models that support tool calls. A context meter shows how much of the model's context window a chat uses, and text and formulas render more reliably. Chats can also be turned into a report, spreadsheet or presentation.

## A fast-moving project

Moose is young. Its first release, 0.1.0 in May, could only "Chat with local AI models through Ollama." Since then it has added a managed Ollama inside the Flatpak, Markdown, per-chat profiles, chat search and export, GPU acceleration through Vulkan, file and image attachments, cloud providers and a Files browser.

It joins other GNOME apps for local AI, such as Alpaca and Newelle. For people who want a native desktop chat app that keeps data on their own machine, there is now a growing choice. Moose can be installed from [Flathub](https://flathub.org/apps/io.github.moooossee.Moose), and its source code is on [GitHub](https://github.com/moooossee/moose).

Source: [Phoronix](https://www.phoronix.com/news/GNOME-Moose-1.0), 6 December 2026
