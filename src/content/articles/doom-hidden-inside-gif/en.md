---
title: "A GIF of DOOM hides a small Linux system that can run the game"
description: "ProgrammingAllar packed DOOM and a small Linux virtual machine into a GIF and a PNG. Rename the picture to .html and the hidden system starts in a browser."
cover: "/images/library/lib-retro-computer-2/cover.webp"
coverAlt: "ZX Spectrum home computer with its peripherals"
coverCredit: "Photo: Marcin Wichary from San Francisco, U.S.A. / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ZX_Spectrum_and_peripherals_(2190356060).jpg"
tags: [it-news, maker, doom, linux]
date: 2026-12-27 07:11
image: /articles/doom-hidden-inside-gif/share.jpg
---

A developer who goes by ProgrammingAllar has hidden DOOM and a small Linux system inside ordinary image files. There are two versions, an animated GIF and a PNG. Both open as normal pictures, yet the same files can also start a virtual machine. Hackaday wrote about the project on December 26.

The system is called Dope OS. The project page describes it as Linux in a virtual machine of the author's own, in a single file.

## One file, several identities

The trick is in the file name. If you change the ending of the picture to .html, a web browser treats it as a page and boots the system. Renamed to .zip, the same file can be unpacked. Renamed to .dmg, it can be mounted as a disk image, the format used by macOS.

This is possible because programs look for their own data in different places and tend to ignore the rest. An image viewer shows the picture and does not care about additional content. Files that are valid in several formats at once are often called polyglots.

The sizes are modest for what is inside. The GIF takes up 6.4 MB and the PNG 4.1 MB. Hackaday also points out that the system's /bin folder contains a shell with more than just DOOM.

## A picture that checks itself

Dope OS calculates its own SHA-256 hash, a kind of digital fingerprint. A value is also printed in the image, so users can compare the two and see whether the file has been altered.

A reader called jpa noted a weakness in the comments on Hackaday. The printed value is only 48 bits long. In the reader's view that is short enough for someone with sufficient computing power to create a different file with a matching value. The check is therefore a nice detail, not strong protection.

## An old idea with a new twist

Hackaday has covered similar experiments before. In 2018 it wrote about an image on Twitter that contained the works of Shakespeare in a ZIP archive, and in 2025 about a single file that worked in six formats.

DOOM is a popular choice for such projects. Running the 1993 shooter on unlikely hardware or in unlikely places has become a tradition among programmers, and this one was announced in the Reddit community devoted to it.

## What it means for you

The project is a demonstration, and viewing the picture does not start the hidden system. You have to rename the file and open it yourself.

It does show why a file name or a preview says little about the full contents. Do not rename and open files from strangers because a message tells you to. Those who run a website that accepts images can take a practical step as well. Re-encoding uploaded pictures on the server usually removes data that does not belong to the image.

Source: [Hackaday](https://hackaday.com/2026/12/26/hiding-doom-inside-a-gif-of-doom-is-pretty-dope/)
