---
title: "Researcher recovers the original source code of the 1988 Morris worm after 38 years"
description: "Sebastian Garcia presented the find at 40C3 and released it on the Internet Archive. The files include six versions of the worm from its author's own backups."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Work tables in the contest area of a hacker conference"
coverCredit: "Photo: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-news, security, history]
date: 2026-12-31 07:28
image: /articles/morris-worm-source-code-found/share.jpg
---

The original source code of the Morris worm, the program that brought down a large part of the internet in November 1988, has been found and published. Security researcher Sebastian Garcia of the Stratosphere Laboratory presented the discovery on December 28, 2026 at the Chaos Communication Congress (40C3) and described it in a blog post. The files are available on the Internet Archive.

Until now, the public knew the worm mainly from code that experts had reconstructed from the running program in 1988. Garcia writes that the reconstruction available from Purdue University is censored, incomplete and deliberately broken.

## A search through old tapes

Garcia emailed more than 30 people who had taken part in the 1988 investigation. Many had lost their copies. Gene Spafford, one of the best-known analysts of the worm, had saved the code to tape in the late 1990s, but the tape became unreadable about 15 years ago.

The trail finally led to an organization that held materials from the trial of the worm's author, Robert Morris. Its inventory listed two magnetic tapes. Staff refused physical access but later sent a download link. Garcia does not name the organization.

That matters for judging the find, because outsiders cannot check where the files came from. Garcia points to other evidence: the files are consistent with each other, and they match memory dumps saved at Berkeley on the night of the attack.

## What the files contain

The package holds about 300 files, among them programs, letters and articles. The most valuable part is six versions of the worm from Morris's own backups, dated October 15 to November 2, 1988. The backups were encrypted, but Dean Krafft at Cornell broke the encryption in November 1988.

The versions show how the worm grew. Early ones spread through two network services. Later ones added random scanning, password guessing and an attack on the mail program sendmail. In the last version, dated November 2, the test messages were off and the text inside the program was hidden.

## A famous explanation in doubt

The usual story blames one decision for the disaster. When the worm found a computer already infected, it still reinfected it in one of seven cases, so machines were overloaded with copies.

Garcia simulated a network of 60,000 computers and got a different result. The network collapsed even without the one-in-seven rule. Copies that were supposed to stop took about 23 minutes to do so, and new infections arrived faster than that.

Another old question stays open: whether Morris had help. An analysis of coding style suggests one author for almost everything, except a fast password-checking routine with an odd history. Garcia calls the evidence inconclusive.

## Why it matters for your business

The worm's methods are familiar. It guessed weak passwords, used trust between computers and attacked services with known weaknesses. Defenses follow the same lines in 2026: unique passwords with a second login step, separate network segments, and fast updates.

The story also carries a lesson about archives. Several experts believed they had a copy until they tried to read it. Test your backups by restoring them, and move old ones to new media in time.

Source: [Stratosphere Laboratory](https://www.stratosphereips.org/blog/2026/12/26/hunting-for-the-worm), [40C3](https://events.ccc.de/congress/2026/hub/en/event/40c3-3056-hunting-for-the-worm-the-recovery-of-the-morris-worm-s-original-source-code-after-38-years/)
