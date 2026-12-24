---
title: "OpenAI ends ChatGPT and Codex support on Intel Macs on January 15"
description: "The ChatGPT desktop app, the Codex CLI and the Codex IDE extension lose official Intel Mac support. Installed copies will keep opening, without guaranteed fixes."
cover: "/images/library/lib-hw-laptop/cover.webp"
coverAlt: "Backlit laptop keyboard"
coverCredit: "Photo: Gre123gr / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Backlit_Laptop_Keyboard.jpg"
tags: [it-news, apple, ai]
date: 2026-12-24 07:39
image: /articles/openai-ends-intel-mac-support/share.jpg
---

OpenAI will stop supporting Intel-based Macs in three of its products on January 15, 2027. The change affects the ChatGPT desktop app, the Codex command line tool and the Codex extension for code editors, 9to5Mac reported on December 23.

The notice sits in the ChatGPT release notes dated December 18. According to 9to5Mac, the site MacMagazine was the first to spot it.

## What stops and what keeps working

Nothing is switched off on the day itself. "Existing installations will not be disabled," OpenAI writes. The company may even publish updated builds after the deadline.

What ends is the promise behind them. From January 15, OpenAI no longer guarantees compatibility or fixes on Intel hardware. If a later version of the app crashes or a feature stops working on an Intel Mac, users should not count on a repair.

The affected products are:

- the ChatGPT desktop app for macOS
- the Codex CLI, including the `codex exec` command
- the Codex IDE extension

ChatGPT in the browser is not affected and keeps working on Intel Macs for regular chats. OpenAI's help page also points out that Apple itself has moved on: macOS 27 is the first major version of the system that requires Apple silicon.

## Check which version you run

Some people with an Apple silicon Mac may still have the Intel version of the app installed, because Apple's Rosetta layer lets it run there. They can simply switch to the native Apple silicon version on the same computer.

To find out which one you have, select the app in Finder, open File and then Get Info, and look at the Kind line. It says either "Application (Intel)" or "Application (Apple silicon)".

## Automated jobs need attention

The change is most likely to catch developers who run `codex exec` in scripts or in a continuous integration system. These jobs often run on a machine nobody looks at every day, and an old Intel Mac mini in a corner is easy to forget.

The advice is to check which computer runs each job, then move Intel-based ones to an Apple silicon Mac or a compatible Linux runner. Each job should be tested on the new machine before the old one is retired.

## Why it matters for your business

There are three weeks left until the deadline, and part of that is holiday time. A short inventory is enough for most companies:

- List the Macs in use and mark the Intel models. The Apple menu, under About This Mac, shows the processor.
- On Apple silicon machines, confirm that the native version of ChatGPT is installed.
- Ask your developers whether Codex runs in any build or deployment script, and on which machine.
- When you replace a Mac, copy files, repositories and projects yourself. Conversations stay in the account, but the files that belong to them do not move automatically.
- If an Intel Mac has to stay in service, do not build a critical process on the ChatGPT app or Codex running there.

A Mac that still does its other work well does not have to be replaced because of this change alone. Its users can open ChatGPT in the browser.

Sources: [OpenAI](https://help.openai.com/en/articles/20001756), [9to5Mac](https://9to5mac.com/2026/12/23/openai-is-dropping-intel-mac-support-for-chatgpt-and-codex-next-month/)
