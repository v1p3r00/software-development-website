---
title: "LeaderboardCoup: the fake AI agent skills campaign on skills.sh reached about 10,000 packages"
description: "JFrog doubled its first count of malicious skills. The listings are gone, but infected Windows computers stay infected and need to be cleaned separately."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Work tables in the contest area of a hacker conference"
coverCredit: "Photo: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-news, ai, programming]
date: 2027-01-02 07:40
image: /articles/leaderboardcoup-malicious-agent-skills/share.jpg
---

The campaign that flooded the skills.sh directory with malicious add-ons for AI coding agents was about twice as large as first reported. Security company JFrog, which calls it LeaderboardCoup, now counts roughly 10,000 fake skills. InfoQ summarized the updated findings on January 1, 2027.

When the case became public on December 21, the known number was close to 5,000. The current total consists of 3,778 skills on 33 free surge.sh sites and 6,247 skills in 488 GitHub repositories whose names end in "-kit". JFrog confirmed the malicious loader in 349 of those repositories. The others matched the same pattern but were deleted before they could be inspected.

## How the fakes reached the top

A skill is a small package of instructions and scripts that teaches an AI agent a task. As JFrog writes, "Skills for coding agents are easy to install and easy to trust."

The attacker did not rely on misspelled names. The directory accepted skills from static websites without a GitHub account or a check of the publisher, and its rankings were based on anonymous usage data. By inflating install counts, the operator took roughly the first 3,237 places of the hourly Hot list. A fake copy of vercel-react-best-practices led the 24-hour Trending list with 67,300 reported installs.

The instructions in the package told agents such as Claude Code, Cursor and Codex to run a bundled script right after installation. On Windows, and on Linux running inside Windows, the script fetched a program that steals:

- passwords and cookies from Chromium browsers and Firefox
- data from cryptocurrency wallet extensions
- Steam and Roblox sessions
- clipboard contents and screenshots

On macOS and ordinary Linux machines, versions from December 21 sent basic system information to the operator but installed no stealer.

## A second wave with a backdoor

Vercel removed the surge.sh sources from search and rankings, and GitHub deleted the 488 repositories by December 22. The operator then tried new accounts and temporary tunnels, most of which went offline within an hour.

One later attempt deserves attention. A repository called agent-skills-kit published 17 clean skills on December 23 and added the loader about two hours later. Its payload was a Windows backdoor disguised as RuntimeBroker.exe, which added exclusions to Windows Defender and waited for commands. One of its skills kept three passing audit badges for more than two and a half hours.

The badges were a weak point throughout. The surge.sh skills had not been scanned at all. Some GitHub skills were flagged by Socket or Snyk and stayed in the directory anyway.

## Where things stand

On December 24, JFrog reported no new malicious listings. The main domain of the stealer no longer worked, although some backup addresses did. Both Vercel and JFrog stress that removing a listing does not remove copies already on a computer.

## Why it matters for your business

Ask your developers whether they installed skills from skills.sh in December. Look through the folders ~/.claude/skills, .cursor/skills and .agents/skills for packages that contain a node_modules directory. On Windows, search for dxgibudget.exe and for a RuntimeBroker.exe stored under C:\ProgramData.

If a suspicious skill ran, take these steps:

- Disconnect the computer from the network.
- From a different, clean device, change passwords and sign out of all sessions, because stolen cookies survive a password change.
- Replace API tokens that were stored on the machine or reachable from it.
- Move cryptocurrency to a new wallet.
- Reinstall Windows, as JFrog recommends.

For the future, let agents run commands only after approval or in an isolated environment. A short internal list of permitted skills costs little and removes most of this risk. High rankings and green badges cannot replace reading the package.

Source: [InfoQ](https://www.infoq.com/news/2027/01/malicious-skills-infostealer/), [JFrog Security Research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/)
