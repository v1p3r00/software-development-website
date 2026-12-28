---
title: "Windows 3.1 source code turns up on the Internet Archive, on an old IBM OS/2 disc"
description: "A disc image dated July 1997 holds 15,071 files of what appears to be the original Windows 3.10 code. It is still protected by copyright."
cover: "/images/library/lib-retro-computer/cover.webp"
coverAlt: "Collection of 8-bit home computers from the 1980s"
coverCredit: "Photo: Simon Inns / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Acorn_8-bit_microcomputers.jpg"
tags: [it-news, software, retro]
date: 2026-12-28 07:38
image: /articles/windows-3-1-source-code-leak/share.jpg
---

The source code of Windows 3.1 has appeared online, more than 34 years after the system went on sale. It was inside the image of an old IBM OS/2 disc that someone uploaded to the Internet Archive on December 25, Notebookcheck reports. The upload was still available when the article was written on December 27, and there was no word of a request to take it down.

Source code is the human-readable form of a program. Microsoft has never released it for Windows 3.1.

## What is on the disc

The image is dated July 19, 1997, and its listing names both IBM and Microsoft. There is a reason for the odd pairing. IBM's OS/2 could run Windows programs, and it did so with the help of Microsoft's own Windows code. IBM called this part Win-OS/2.

According to Notebookcheck, the disc does not contain IBM's finished Win-OS/2 work. It appears to be Microsoft's own code as it stood when Windows 3.10 was completed in March 1992, as build 103. The collection has 15,071 files and seems largely untouched.

Neither Microsoft nor IBM is quoted in the coverage, so the origin is an assessment based on the files themselves.

## It can be built

Developers have already turned the code into a working Windows 3.1, according to a guide on GitHub that Notebookcheck cites. They did it under MS-DOS 6.22 in the 86Box emulator. The process needs about 500 MB of disk space and can take up to five hours.

This is a strong sign that the collection is complete. A leaked fragment usually cannot be compiled.

## Jokes, lunches and a hidden switch

The files also show how the developers worked. Comments contain blunt remarks, and one file includes a joke about "gaben", a reference to Gabe Newell, who worked at Microsoft before founding Valve. Another file holds emails and surveys about lunches for interns.

The most interesting detail for historians concerns AARD. This was a hidden check meant to show false error messages when Windows ran on a competing version of DOS, such as DR-DOS. An undocumented option in Microsoft's diagnostic program MSD turns this check off. The dispute over such methods ended with a 280 million dollar settlement with the company Caldera, according to Notebookcheck.

## Old, but not free

The age of the code does not change its legal status. It remains protected by copyright, and being available for download does not make it open source.

This matters most to projects such as Wine and ReactOS, which recreate Windows functions without using Microsoft's code. Their developers must avoid leaked source, because reading it could put the legal basis of their work at risk.

Windows code has leaked before. Parts of Windows 2000 got out in 2004. In 2020, code from Windows NT 3.5, Windows XP and Server 2003 appeared.

## What it means for you

For everyday users there is no security concern. Windows 3.1 has been out of support for many years, and today's Windows 11 is built on the separate NT line.

If you are a developer, do not copy anything from the files into your own project, and stay away from them if you contribute to Wine or ReactOS. If you are only curious about the era, the Internet Archive has for years offered old Windows 3.1 programs that run in the browser.

We do not link to the leaked files.

Sources: [Notebookcheck](https://www.notebookcheck.net/Windows-3-1-source-code-leaks-on-the-Internet-Archive-via-an-old-IBM-OS-2-disc.1488345.0.html), [Tom's Hardware on the Internet Archive's Windows 3.1 collection](https://www.tomshardware.com/uk/news/internet-archive-windows-3-1-programs,31194.html)
