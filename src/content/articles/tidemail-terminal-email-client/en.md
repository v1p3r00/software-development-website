---
title: "TideMail is an open-source email client for the terminal"
description: "It shows accounts, labels, messages and a reading pane in one split view and works with keyboard or mouse."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, open-source, apps]
date: 2026-12-05 04:15
---

TideMail is a new open-source email client that runs in the terminal. It is written in Go and made by Allie Bayless, who according to OMG! Ubuntu was part of the original SimCity development team in the 1980s. Joey Sneddon reviewed it for OMG! Ubuntu on 4 December 2026 and said it "makes a solid case for doing it," meaning handling email in a terminal at all.

## A modern layout in text mode

TideMail uses a split-pane layout with accounts, labels, a message list and a reading pane side by side. "It can be used entirely from the keyboard, but it does support mouse input too," Sneddon wrote. It handles several accounts, with both a unified inbox and separate views per account.

A setup wizard covers Gmail, Yahoo, iCloud, Outlook and custom IMAP servers. Sneddon tested it with a Vivaldi webmail account. Mail can be refreshed by hand or on a set interval, and desktop notifications include actions such as marking a message read or deleting it.

## Features

The client supports labels, search, snoozing, drafts, an unread-only filter and a local tags mode. Images in emails are shown on request with the `I` key, in terminals that can display graphics. Sneddon used Ghostty. Trusted senders can be approved so their images load automatically.

The composer, opened with `c`, supports attachments, drafts and scheduled sending, and a sent message can be pulled back with `ctrl` + `z` within a few seconds. Spell check is available but must be turned on. There is a settings panel inside the interface, with one catch: "Do remember to press `alt` + `s` after you make changes because if you just `esc` to back out, they won't take."

TideMail also has optional AI features, off by default, for summaries, triage and grammar checks. They work with OpenAI-style API keys or a local Ollama server. Sneddon did not test them. Command-line options allow scripting.

## Installing it

On Ubuntu, TideMail installs with a script from its [GitHub repository](https://github.com/allisonhere/tidemail). It goes into `~/.local/bin` and adds a shortcut to the app grid. That shortcut opens Ubuntu's default terminal, Ptyxis, which cannot show images, so users who want pictures should start TideMail from a terminal that supports them. The client checks for updates on its own, which can be turned off. On Sneddon's system it used about 80 MB at start and about 200 MB running in the background.

## Where it fits

Terminal mail clients such as mutt, NeoMutt and aerc have loyal users. The review does not compare TideMail with them directly, but its notifications, scheduled sending and graphical touches aim at people who want the speed of a terminal app with features they know from desktop clients.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/12/tidemail-terminal-email-client), 4 December 2026
