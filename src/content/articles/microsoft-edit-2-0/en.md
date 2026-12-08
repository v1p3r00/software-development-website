---
title: "Microsoft's open-source terminal editor Edit 2.0 adds syntax highlighting"
description: "The release also improves regex search and replace and adds new editing shortcuts."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Developers working on laptops at a hackathon"
coverCredit: "Photo: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-news, linux, open-source, dev]
date: 2026-09-18 02:15
---

Microsoft has released version 2.0 of Edit, its small open-source text editor for the command line. The biggest addition is syntax highlighting for around 20 languages. The release also improves Find and Replace and adds new editing shortcuts. OMG! Ubuntu published its report on 17 September 2026 and updated it the next day.

## What Edit is

Edit is a small, cross-platform text editor that runs in the terminal. It uses VS Code-style keyboard shortcuts, supports the mouse, handles both LF and CRLF line endings and can open several files at once. Microsoft open-sourced it in 2025 as a modern replacement for the old MS-DOS editor. It is written in Rust.

## Syntax highlighting

Edit 2.0 highlights code in C, C++, C#, F#, Go, Java, JavaScript, JSON, Lua, Markdown, Odin, PowerShell, Python, Ruby, Rust, shell script, TOML, XML and YAML. According to the release notes, the feature adds only about 40 KB to the program and processes text at more than 100 MB per second, so it does not slow down a tool that is meant to start instantly.

## Editing and search

Find and Replace can now reuse the matched text in the replacement. New shortcuts move lines up and down with Alt+Up and Alt+Down, indent or unindent a selection with Tab and Shift+Tab, and select the current line with Ctrl+L.

Smaller changes include visible whitespace inside a selection, a dot in the terminal title when a file has unsaved changes, a file picker when Edit is opened on a folder, natural sorting in that picker, and automatic creation of missing parent folders when saving. There is also first support for a settings.json file, limited for now to file type associations (`files.associations`).

## Building and installing

Building Edit now needs Rust 1.93 or newer. Earlier versions needed a nightly compiler. The GitHub repository also gained a snapcraft.yaml file.

On Ubuntu, Edit is available as an unofficial snap maintained by Aaron Prisk of Canonical. It installs with `sudo snap install msedit --classic` and starts with the `msedit` command. The full release notes are on [GitHub](https://github.com/microsoft/edit/releases/tag/v2.0.0).

## Why it matters

Edit gives Windows, macOS and Linux users the same simple terminal editor, with shortcuts people already know from VS Code. For anyone who finds Vim or Emacs too complex and nano too limited, syntax highlighting was the main missing piece. With version 2.0, Edit is a more practical choice for quick edits to config files and scripts.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/microsoft-edit-2-0-update), 18 September 2026
