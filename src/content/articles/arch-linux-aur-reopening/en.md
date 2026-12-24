---
title: "Arch Linux gives no date for reopening the AUR, saying it will return when it is ready"
description: "The user repository was closed after waves of malware this year. The team is working on trusted publishing, a report button and stricter adoption rules."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Volunteer repairing a computer at a Linux Day event"
coverCredit: "Photo: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-news, linux, security]
date: 2026-12-24 07:11
image: /articles/arch-linux-aur-reopening/share.jpg
---

The Arch Linux team has set no date for reopening the Arch User Repository. In its monthly report for November, it answers the question of when with "when it's ready." Phoronix wrote about the report on December 22.

The AUR is a collection of build recipes made by users. Arch users go there for programs that are missing from the official repositories. Anyone could contribute, which made it both useful and easy to abuse.

## Why it was closed

This year, attackers compromised many AUR packages and used them to spread malware in several waves. Spam and profanity also appeared in packages contributed by users. The team halted package adoptions, and access to the repository was closed.

Adoption means that a user takes over a package whose maintainer has left. The rest of the community may already trust such a package, so it is an attractive target.

The report says the team is improving the process to "hold back the flood of malware we've seen in waves earlier this year." It asks for patience and points to the bug tracker, where progress can be followed.

## What is being prepared

Phoronix lists several changes in development:

- protection against fake email addresses in commits
- a trusted publishing feature
- automatic marking of outdated packages
- no adoption for high-value packages
- a button for reporting malicious packages

It is not known which of them must be finished before the AUR opens again.

## Other news from the report

Security was the main topic of the month. The team fixed several urgent vulnerabilities, including one called java4shell, and released the patches as soon as possible. Arch has also moved to OpenSSL 4.0, the new version of a library that many programs use for encrypted connections.

Allan McRae, a longtime developer of Arch and its package manager Pacman, has left the project. The report thanks McRae for the work done.

People who want a GitLab account for the project have had to wait a long time. The team is working on this process as well.

## What it means for you

The closure affects the AUR, and the official Arch repositories continue to receive updates. If you use Arch or a system based on it, these steps make sense now:

- List the packages that did not come from the official repositories with `pacman -Qm`.
- Remove those you no longer need. They will not receive updates through the AUR while it is closed.
- For the rest, look for a version in the official repositories, a Flatpak, or a release directly from the author.
- Be careful with unofficial copies of the AUR. They may contain the same bad packages.

When the AUR returns, read the build file before every installation. New checks will lower the risk, but the content will still come from users.

Sources: [Phoronix](https://www.phoronix.com/news/Arch-Linux-AUR-When-Ready), [Arch Linux monthly report](https://monthly-reports.archlinux.page/2026/11/)
