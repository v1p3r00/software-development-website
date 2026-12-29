---
title: "Anthropic removes an undisclosed device check from Claude Desktop after criticism"
description: "The component could read up to 136 details about a computer. Anthropic calls it an anti-fraud test, while critics call it spyware."
cover: "/images/library/lib-security-cctv/cover.webp"
coverAlt: "Surveillance camera on a pole"
coverCredit: "Photo: Holzklöppel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Surveillance_camera_in_K%C3%B6nigsdorf.jpg"
tags: [it-news, security, privacy, ai]
date: 2026-12-29 07:48
image: /articles/claude-desktop-device-check/share.jpg
---

Anthropic has removed a device check from its Claude Desktop app after outside developers found and described it. The company had not publicly announced the component, known by its file name as Umber Finch. Versions 20.3155.2 and 19.39161.8, both from December 28, 2026, no longer contain it, according to The Next Web and Sulat.

Addy Osmani of Anthropic confirmed the check on X on December 27: "This was a test on some Claude Desktop accounts to help us catch account farms and people who resell access to Claude." Sulat also found a short note inside the app itself, which describes the file as "Anti-fraud code that belongs to Anthropic."

## What the check could read

The developers of LiteLoaderCC, an unofficial plugin project, examined the file. It was shipped encrypted inside the app, and Anthropic's server supplied the key and the list of things to check.

When they ran it offline on Windows, it produced a report with 136 fields. Among them were:

- the Windows machine ID and keys of the security chip
- user names, time zone and language settings
- antivirus status, disk encryption and signs of a virtual machine
- local network addresses, proxy settings and open ports
- whether the computer belongs to a company network

It also counted key presses and mouse events for five seconds. It did not record which keys were pressed.

The full list shows what the component was able to collect. It does not show what was sent. In the one live session the developers recorded, the server asked for 26 checks. Part of the answer was encrypted, so they could not read all of it. Sulat found no evidence that all 136 fields were ever uploaded.

## Chats were not found in the reports

Osmani wrote: "It didn't read your chats and we've turned off the test." The outside analysis fits this, as the developers found no query for chat content. They add that they could not decode every command.

They found no setting for users to turn the check off. Sulat, citing the same audit, says that switching off analytics did not stop it either.

## What critics say

Nadim Kobeissi, director of Symbolic Software, called the component spyware and told people to uninstall Claude. Gergely Orosz, author of The Pragmatic Engineer, also used that word, removed the app and wrote: "This crosses a line." A public note on X says that taking device data without consent "matches a common definition of spyware."

LiteLoaderCC was more restrained and said its report was "not a panic piece."

"Spyware" is the critics' description. What is confirmed is that the check existed, that it ran on some accounts and that it was not publicly announced. Many online services examine devices to detect fraud. The dispute is about how much this one could read and why it was hidden.

## What Anthropic has not explained

- how many accounts were part of the test
- which data was actually collected and how long it is kept
- whether anyone was banned because of it
- whether another check has taken its place

The privacy policy does cover device type, operating system and identifiers for preventing fraud. The Next Web notes that it does not mention antivirus software, keyboards or mice.

Osmani left open whether the check will return: "We'll share more about how it works if we decide to make this part of our abuse prevention." In a later reply Osmani said they had not been involved in the change and had asked for "a higher bar in the future."

This is the second such case this year. In July Anthropic removed hidden code from Claude Code that looked for signs that a user was in China.

## What to do

The file first appeared in a Linux release on December 15. Version 20.3155.1 from December 24 still contains it on Windows, Mac and Linux. Open the app's version information and update to 20.3155.2 or later. If you are on the 19 series, you need 19.39161.8. Anthropic says that the test is already switched off, but the update also removes the file.

## Why it matters for your business

Companies often have rules about what software may collect from work computers. If your team uses Claude Desktop, check the installed versions and note the case in your software records. If you need to know whether your machines were part of the test, ask Anthropic's support in writing, since this information is not public. The same questions about device data are worth asking every supplier whose program runs on company computers.

Sources: [The Next Web](https://thenextweb.com/news/claude-desktop-hidden-device-check-umber-finch-anthropic), [Sulat](https://news.sulat.com/2026/12/28/claude-desktop-device-check/)
