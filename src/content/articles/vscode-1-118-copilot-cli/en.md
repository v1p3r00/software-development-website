---
title: "Visual Studio Code 1.118 adds auto model selection to Copilot CLI"
description: "The editor now picks a model for Copilot command line tasks on its own."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Classic IBM Model M mechanical keyboard"
coverCredit: "Photo: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-news, developer-tools, ai]
date: 2026-04-30 02:15
---

Microsoft's Visual Studio Code 1.118 brings automatic model selection to the Copilot CLI, keyboard shortcuts for switching agent sessions and an opt in preview of TypeScript 7.0. Help Net Security reported on the release, then available as an Insiders build, on 30 April 2026.

## Copilot CLI picks the model

The biggest change concerns the Copilot CLI, the command line version of GitHub Copilot that VS Code can also run in the background for agent sessions. It can now choose a model automatically for each request. Responses in the chat panel show a badge naming the model that handled them, so developers can see which model wrote an answer.

A technical change under the hood simplifies packaging. The Copilot CLI SDK now gets the `node-pty` terminal library from VS Code itself through `hostRequire`, so its binaries no longer have to be copied into a separate prebuilds folder.

## Agents app

VS Code's view for agent sessions gets two improvements. Session titles now come from the session title APIs of the Copilot CLI SDK, which should make sessions easier to tell apart. Developers can switch between sessions with Ctrl+1, Ctrl+2 and similar shortcuts, which helps when several agents work on different tasks at once.

## Chat customisation and TypeScript 7.0

The chat customisation menu now shows a description for each option, addressing GitHub issue 295151, where users had asked for clearer explanations.

For TypeScript developers, a new opt in setting switches the editor to nightly builds of TypeScript 7.0. This is the major version in which Microsoft is porting the TypeScript compiler and language service to Go, with the goal of much faster builds and editor responses. The stable TypeScript service remains available, so developers can try the new version and switch back.

## Insiders first

The changes appeared first in the Insiders channel, where Microsoft ships new VS Code features daily before they reach the monthly stable release. Help Net Security's report does not mention security fixes in this version.

## Why it matters

VS Code is the most widely used code editor, and Microsoft is turning it into a hub for AI agents. Automatic model selection and quicker session switching point in the same direction: developers are expected to run several AI assistants in parallel and let the tool decide which model fits each task, while still being able to see what happened.

Also reported by: [VS Code on GitHub](https://github.com/microsoft/vscode/issues/295151)

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/04/30/visual-studio-code-1-118-released/), 30 April 2026
