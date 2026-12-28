---
title: "KiCad's circuit board engine gets an experimental port to the new Blood language"
description: "BackplaneWorks has rewritten KiCad's board and schematic engines in Blood, a language made public days earlier. The editor is written in Rust. Keep regular KiCad."
cover: "/images/library/lib-maker-cnc/cover.webp"
coverAlt: "Small CNC machine milling a circuit board"
coverCredit: "Photo: Psychlist1972 / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:CNC_PCB_Milling_Machine.jpg"
tags: [it-news, open-source, maker]
date: 2026-12-28 07:02
image: /articles/kicad-engine-blood-port/share.jpg
---

A team called BackplaneWorks has published an experimental port of the engine behind KiCad, the widely used open-source program for designing circuit boards. The project, KiCad Blood, appeared on GitHub on December 25, Notebookcheck reports. It moves KiCad's schematic and board engines from C++ to Blood, a programming language whose compiler had been opened to the public only three days earlier.

## What the port can do

KiCad consists of several parts. Eeschema handles the schematic, and Pcbnew handles the physical board. KiCad Blood covers the engines of both and adds a new desktop editor written in Rust with the GPUI framework.

According to Notebookcheck the first version can:

- open and save KiCad 10 files, changing only the items you edited
- run the electrical rules check (ERC) and the design rules check (DRC)
- export the Gerber and Excellon files that board factories need
- answer commands through KiCad's programming interface, the IPC API
- import designs from Altium, Eagle, EasyEDA and Allegro

## What is not finished

The developers mark the design rules check, the interactive router and the desktop editor as partial. ODB++ export is refused by default. If a command is missing, a setting can pass it on to a real KiCad installation.

The authors themselves advise people to keep the regular version of KiCad installed and to compare every manufacturing file with KiCad's own output. That is sensible advice, because an error in a Gerber file only shows up when the finished board arrives.

Experimental builds exist for Linux and Windows on x86-64 and for Macs with Apple silicon. The desktop editor has to be compiled from source. The code is licensed under GPL 3.0 or later, and the project is neither part of KiCad nor endorsed by it.

## What Blood is

Blood comes from Anomaly, the company behind the OpenCode programming assistant. It is a systems language, intended for the same kind of work as C++ and Rust. Linuxiac reports that it checks memory safety when the program is compiled, does without a garbage collector and is available under the MIT licence.

It is a pre-alpha, which means very early. The developers do not promise that code written today will work with later versions before 1.0. They also admit that the memory safety checker still lets some unsafe programs through, and warn against using its unaudited encryption code in production.

A project as large as KiCad is therefore also a trial for the language. It shows that Blood can handle a big existing program, but not yet that the result is reliable.

## Made with AI agents in mind

The same engine powers Backplane, a workspace in which AI coding agents such as Claude Code or Codex can edit KiCad projects and mechanical CAD files. Backplane is released under the MIT licence. This explains part of the motivation. An agent needs an engine it can control with commands, without clicking through windows.

## What it means for you

If you design boards as a hobby or for work, there is no reason to switch. Regular KiCad remains the tool to use for anything you plan to have manufactured.

You may want to try the port if you are interested in new programming languages or in automating board design. Work on a copy of your project, run DRC in the original KiCad as well, and compare the Gerber files in a viewer before ordering anything.

Sources: [Notebookcheck](https://www.notebookcheck.net/KiCad-s-PCB-and-schematic-engine-gets-an-experimental-port-to-the-new-Blood-language-with-a-Rust-desktop-editor.1488768.0.html), [Linuxiac](https://linuxiac.com/opencode-developers-unveil-blood-a-new-systems-programming-language/)
