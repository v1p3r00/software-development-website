---
title: "FL Studio urges users to update after code execution flaw found in project file handling"
description: "Image-Line fixed a bug affecting every version from FruityLoops 2.7 to FL Studio 2026.1. A crafted project file could run code on the user's computer."
cover: "/images/library/lib-creative-audio/cover.webp"
coverAlt: "Faders of an audio mixing console"
coverCredit: "Photo: Lchader / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Audio_mixer_close_up.jpg"
tags: [it-news, creative-tools, security, music-production]
date: 2026-12-13 07:30
image: /articles/fl-studio-code-execution-flaw/share.jpg
---

Image-Line, the company behind the FL Studio music production software, is asking users to update after fixing a code execution vulnerability that is present in a very long line of releases. The flaw affects every version from FruityLoops 2.7 through FL Studio 2026.1. Opening a specially crafted project file was enough to run code on the user's computer, BleepingComputer reported on Thursday.

The fix is in FL Studio 2026.2. It is free for licensed users under the company's Lifetime Free Updates policy and is also available to trial users.

## A shared image parser

The bug sits in a bitmap parser that FL Studio uses to load images. The same parser is shared by several plugins, including BeepMap and Harmor. A malicious .flp project or a .zip project archive that contains a component relying on this parser can trigger the code execution.

Image-Line says the flaw was found with AI-assisted analysis. It has not named who discovered it, and no CVE identifier is given in the report.

The company first posted an alert on its forum on 3 December. It later emailed users about an "important security fix" in version 2026.2, and the message quickly spread on X. BleepingComputer notes that vendors rarely email customers about local code execution flaws unless there is evidence of active exploitation. It also points out that people running pirated copies will not receive the email.

## No confirmed attacks

BleepingComputer has not confirmed any exploitation in the wild. Image-Line's advisory states: "In principle, it has always been possible for a third-party FL Studio project file to do something unexpected or malicious." A later version of the advisory adds: "Until late 2026, we had never seen it happen." That line was not in the original forum alert from 3 December.

BleepingComputer asked Image-Line whether the flaw has been exploited, who found it and whether the affected plugins are also vulnerable when used in other digital audio workstations. The company had not answered at the time of publication.

## Old installers pulled

Image-Line has also stopped distributing installers for all versions older than 2026.2. Existing installations keep working. "Legacy installers you have already downloaded will continue to install and unlock as before," the company says.

The decision drew criticism. On the KVR Audio forum, a Harmor owner complained that the knowledge base names Harmor specifically but does not say whether the VST version of the plugin is affected. A Reddit user argued that removing legacy installers could push people toward third-party download sites that may carry malware.

Version 2026.2 itself is a regular feature update. According to Mixdown, it adds the PitchHiker pitch correction plugin, the Pressure mastering compressor, six-stem separation with dedicated guitar and piano stems, and up to 25 insert effects per mixer track.

## Why it matters for your business

Studios, agencies and schools often trade project files between producers, clients and students. That makes the project file a realistic attack path.

- Update every FL Studio installation to 2026.2 or later, using only Image-Line's official download page.
- Do not open .flp files or zipped project archives from unknown or untrusted sources, whatever version you run.
- If you need to keep an older version for compatibility, isolate that machine and only open projects you created yourself.
- Do not look for old installers on third-party sites. They are a common way to spread malware.

Source: [BleepingComputer](https://www.bleepingcomputer.com/news/security/fl-studio-tells-users-please-update-to-fix-code-execution-flaw/), [Mixdown](https://mixdownmag.com.au/news/image-line-adds-pitch-correction-and-a-mastering-compressor-in-fl-studio-2026-2/)
