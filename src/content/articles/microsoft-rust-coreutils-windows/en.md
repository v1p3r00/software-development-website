---
title: "Microsoft ships Rust Coreutils natively on Windows"
description: "The bundle includes uutils coreutils, findutils and a GNU-compatible grep."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Stickers and pins about Linux and free software on a table"
coverCredit: "Photo: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-news, linux, open-source, dev]
date: 2026-06-10 19:45
---

Microsoft has released Coreutils for Windows, a package that brings familiar Linux-style command-line tools to Windows without WSL. OMG! Ubuntu reported on 10 June 2026 on the release, which Microsoft announced at its Build 2026 developer conference.

## Built on uutils

The package is based on uutils, a reimplementation of the GNU coreutils written in Rust. Ubuntu has already adopted uutils in recent releases, although it still ships GNU coreutils for some components. Microsoft's package is a single binary that combines uutils coreutils, uutils findutils and a GNU-compatible grep.

It includes everyday commands such as `cat`, `cp`, `ls`, `mv` and `uptime`. Commands that depend on POSIX-only features, such as `chmod`, `chown` and `kill`, are left out, because Windows handles permissions and process signals differently.

## No Linux layer needed

Coreutils for Windows does not use the Windows Subsystem for Linux or any other compatibility layer. The tools install natively and run directly in Command Prompt and PowerShell. Microsoft's stated goal is to let developers use "the same commands, flags and pipelines" across Windows, Linux, macOS, WSL and containers.

That matters for developers who write build scripts or documentation meant to work on every platform. Until now, Windows users needed WSL, Git Bash, Cygwin or similar tools to run the same commands.

## How to install

The package can be installed with `winget install Microsoft.Coreutils`. A standalone .exe is also available from the project's GitHub release, version 2026.5.29.

## Caveats

Some commands clash with built-in CMD or PowerShell commands of the same name, such as `ls` and `cat`, which PowerShell already maps to its own cmdlets. Behaviour can also differ from Linux because of differences in line endings, the lack of POSIX signals and the way permissions work. Microsoft publishes a compatibility table on GitHub that shows how each command behaves in each shell.

## WSL containers

At the same conference, Microsoft also announced WSL containers, which run Linux containers on Windows without Docker Desktop, Podman or similar tools. Together, the two announcements show Microsoft trying to make Windows a more comfortable home for developers who spend much of their time in Linux tools.

The project's code is on [GitHub](https://github.com/microsoft/coreutils).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/microsoft-release-windows-coreutils), 10 June 2026
