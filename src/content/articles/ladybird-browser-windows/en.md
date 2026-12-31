---
title: "Ladybird, the browser with its own engine, releases a Windows alpha"
description: "Version 2026.53.0 is the first with a native Windows build for x64 PCs. The team tells users to expect bugs and makes no security promises."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Classic IBM Model M mechanical keyboard"
coverCredit: "Photo: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-news, open-source, web]
date: 2026-12-31 07:39
image: /articles/ladybird-browser-windows/share.jpg
---

The Ladybird browser is now available for Windows. Project founder Andreas Kling announced on December 30, 2026 that the alpha runs on Microsoft's system starting with version 2026.53.0. Until now, test builds existed only for Linux and macOS.

Ladybird is one of the few browsers that do not use an engine from Google, Apple or Mozilla. Its team writes its own code for showing pages and running scripts. According to Kling, the Windows release was planned for much later, but many users asked for it and the team moved it forward.

## A native Windows program

The Windows version uses the same engine as the builds for macOS and Linux, and it is a native program. The announcement lists what has been adapted to the system:

- pages are drawn with Direct3D, the Windows graphics interface
- video is decoded on the graphics chip
- web content runs in a sandbox, separated from the rest of the computer
- spell checking and media controls use the services built into Windows
- the browser can download and install new versions automatically

The download is for x64 PCs only, meaning computers with 64-bit Intel or AMD processors. The announcement does not mention a build for Windows laptops with Arm chips. It also does not say which Windows version is the minimum.

## The youngest of three versions

Kling asks people to "expect some bugs." The Windows version is the youngest of the three, so it may have faults that do not appear on macOS or Linux.

The warning on security is just as direct: "we make no promises about security in the alpha." The sandbox lowers the risk from a malicious page, but the team does not claim that the browser is safe for everyday use.

Broken sites can be reported from inside the browser. After a crash, users can read the crash report first and then decide whether to send it. The team says reports from the first month of the alpha helped it fix many problems.

## One month after the first alpha

Ladybird [reached alpha in November 2026](/articles/ladybird-browser-alpha/) after four years of development. That release had tabs, bookmarks, history and a built-in content blocker, but no extensions and no import from other browsers. Some sites did not work.

The project is paid for by sponsors and donors, which lets the team work on it full-time. Almost all other browsers rely on one of three engines: Blink from Google, WebKit from Apple or Gecko from Mozilla. Sites are usually tested against these, so a new engine has to cope with pages that nobody has checked in it.

## Why it matters for your business

Ladybird is not a browser for work yet. For companies with a website it is still useful to know about, and a Windows version makes it much easier to try.

- **Do not use it for sensitive accounts.** Keep banking, email and company systems in a browser that has full security support.
- **Test your site in it.** If a page breaks in Ladybird, first check whether your code depends on behavior found only in Chrome. Fixing that can also help visitors with Firefox and Safari.
- **Report what fails.** A clear report from inside the browser helps the developers.
- **Use a spare or virtual machine.** This keeps an alpha program away from your work files.

Source: [Ladybird](https://ladybird.org/posts/windows-alpha/), [gHacks](https://www.ghacks.net/2026/11/27/ladybird-browser-enters-alpha-bringing-a-fourth-independent-engine-to-the-web/)
