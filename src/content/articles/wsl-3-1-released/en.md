---
title: "Microsoft ships WSL 3.1 with dozens of bug fixes and container tooling updates"
description: "The new Windows Subsystem for Linux release improves the wslc container tool, enables Arbitrary Code Guard for the service and fixes many bugs."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, windows, developers]
date: 2026-12-13 07:35
image: /articles/wsl-3-1-released/share.jpg
---

Microsoft released version 3.1 of the Windows Subsystem for Linux (WSL) on Friday. It is the latest feature update for the layer that lets Windows users run Linux distributions and tools next to their Windows applications. According to Phoronix, the release is mainly about stability, with dozens of bug fixes spread across the codebase, plus a handful of new features and security changes.

WSL has become a standard part of many developer setups on Windows. It is used to run Linux shells, build tools, databases and containers without a separate virtual machine or a dual boot setup.

## Changes in the container tool

Several of the listed improvements concern wslc, the WSL command line tool for containers. Version 3.1 brings:

- Docker image events in the output of the `wslc events` command, so tools that watch events can now see image activity as well.
- Hardened localhost resolution in WSLC.
- Better startup diagnostics for WSLC, which should make it easier to find out why the container environment does not start.

## Networking and security

Microsoft has enabled TCP_NODELAY on localhost relay connections. This option turns off the buffering of small network packets, which usually reduces latency for interactive traffic such as development servers, debuggers and database clients that talk to Linux services through localhost.

On the security side, Arbitrary Code Guard (ACG) is now enabled at the service level. ACG is a Windows exploit mitigation that stops a process from creating or changing executable code in memory at runtime. Phoronix describes the change as a way to improve process security for the WSL service.

## A more visible keep-alive setting

The release also makes the "Keep WSL VM alive" setting easier to find for users. The option controls whether the lightweight virtual machine behind WSL keeps running when no Linux process is active. Keeping it alive avoids startup delays, while letting it shut down frees memory for other applications.

The full list of changes is available in the WSL 3.1.0 release notes on GitHub.

## Why it matters for your business

For development teams that work on Windows but deploy to Linux servers, WSL updates directly affect daily work. Version 3.1 is a maintenance release, so the main reasons to install it are the bug fixes and the added hardening.

- Roll the update out to developer machines in a controlled way, for example to a pilot group first, and check that internal scripts and container workflows still run.
- If your team uses wslc for containers, review the new startup diagnostics when a container environment fails to start.
- Decide on a company default for the "Keep WSL VM alive" setting. On laptops with limited memory, a VM that shuts down when idle can be the better choice.
- Keep WSL on the list of software your IT team patches regularly, as it runs code with access to both Windows and Linux files.

Source: [Phoronix](https://www.phoronix.com/news/Windows-WSL-3.1-Released)
