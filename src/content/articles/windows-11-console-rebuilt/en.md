---
title: "Windows 11 console gets regex search, Sixel images and 10x speed"
description: "The changes landed in Canary build 29558."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Program code on a computer monitor"
coverCredit: "Photo: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-news, windows, developer-tools]
date: 2026-03-31 16:15
---

Microsoft is giving the built-in Windows console its biggest overhaul in years. Windows 11 Insider Preview Build 29558.1000, released to the Canary Channel on 30 March 2026, brings faster text output, a new rendering engine, inline images and better accessibility to the classic console host. Help Net Security reported the changes on 31 March 2026.

## Code from Windows Terminal

The console host is the window that opens for Command Prompt, PowerShell and other command-line programs when Windows Terminal is not used. Its code is part of the open-source Windows Terminal project on GitHub. Microsoft is now bringing many community contributions from that project into the version that ships with Windows.

## What is new

- A new optional rendering path based on Atlas and Direct3D. It is switched on with the registry value UseDx=1 (DWORD) under HKCU\Console. The original renderer gains support for bold fonts.
- Scrolling text is up to about 10 times faster in some scenarios, according to the related GitHub pull request.
- The Find dialog supports regular expressions.
- Pasting no longer drops characters that the output code page cannot represent, a long-standing bug.
- Support for OSC 52, which lets command-line programs write directly to the clipboard.
- Sixel images can be shown inline. Microsoft's example is the WinGet package manager displaying application icons in the console.

## Accessibility and fixes

Microsoft rewrote the old Microsoft Active Accessibility integration and parts of UI Automation. The F7 command history window and the F2 and F4 line editing windows were redesigned to work better with screen readers and other terminal emulators. "Snap on input" is now on by default only when virtual terminal processing is active, and it behaves more reliably in WSL and PowerShell. Alt plus numpad input no longer mistranslates text in code page 936, and rectangular copy through Edit and Mark works correctly again.

## Other changes in the build

The build also fixes an authentication error with Azure Virtual Desktop, speeds up power settings under System, Power and Battery, lets chkdsk accept volume paths with spaces when they are in quotes and removes an error message in the Group Policy Editor.

## Only for the brave

The Canary Channel is Microsoft's earliest and least stable test ring. Features there may never reach the public release, and leaving the channel requires a clean install of Windows 11.

## Why it matters

Many developers and administrators still use the classic console every day, often without noticing, for example when a tool opens its own window. Faster output, modern terminal features and better screen reader support make it closer to Windows Terminal, while keeping compatibility with old programs that depend on the console host.
Also reported by: [Windows Insider Blog](https://blogs.windows.com/windows-insider/2026/03/30/announcing-windows-11-insider-preview-build-for-canary-channel-29558-1000/)

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/03/31/windows-11-console-upgrade-speed-boost/), 31 March 2026
