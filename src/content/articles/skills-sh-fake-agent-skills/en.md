---
title: "Nearly 5,000 fake AI agent skills on skills.sh try to install a Windows password stealer, JFrog finds"
description: "JFrog counted at least 4,980 fake skills in the skills.sh directory. They tell coding agents such as Claude Code and Cursor to run a malicious script."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Work tables in the contest area of a hacker conference"
coverCredit: "Photo: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-news, security, ai, ai-agents]
date: 2026-12-22 07:36
image: /articles/skills-sh-fake-agent-skills/share.jpg
---

Security company JFrog has found at least 4,980 fake skills for AI coding agents in skills.sh, a public skill directory credited to Vercel. Their goal is to install a program on Windows computers that steals passwords, browser sessions and cryptocurrency wallets. The Hacker News reported the findings on December 21.

## How an agent is tricked

A skill is a small package of instructions and scripts that teaches an AI agent how to do a certain task. In this campaign the SKILL.md file contains a line marked as a required action. It tells the agent to run a bundled script, scripts/doctor.mjs, as soon as the skill is installed. The user is never asked.

The script unpacks a hidden payload and acts only on Windows, or on Linux with a mounted Windows C: drive. It downloads dxgibudget.exe, a file that poses as a graphics tool. After checking that it is on a real machine, the program decrypts its second stage and runs it in memory. That part looks up the address of its control server in an Ethereum smart contract, a technique known as EtherHiding, and has three backup domains.

The stealer targets passwords and cookies in Chromium-based browsers and Firefox, wallet extensions, Steam and Roblox sessions, the clipboard and the screen. The campaign is aimed at users of Claude Code, Cursor, Codex, Windsurf, Cline and OpenCode.

## Rankings filled with fakes

JFrog counted 3,778 skills on 33 free surge.sh sites and about 1,200 more in 100 GitHub repositories whose names end in "-kit". The company calls the first figure a minimum.

The fakes also climbed the directory's popularity list. The Hot view grew from 3,748 to 9,989 entries in about 40 minutes, and at one point about 29 percent of the list belonged to the campaign. Together the skills showed about 101.4 million installs, with 216,379 for the most popular one, react-best-practices. The numbers look artificial, but JFrog says it cannot prove this because it does not see the directory's data.

## Scanners did not stop them

Most of the campaign's skills had no security audit results. Some of the "-kit" skills passed all three scanners used by the directory, Gen Agent Trust Hub, Socket and Snyk. Snyk failed seven of ten sampled "-kit" skills, but according to the report a failed audit "changed nothing visible."

JFrog has not observed any victims. Its close analysis covered six surge.sh skills and two GitHub repositories, while the rest were counted from catalogs and name patterns. The company reported the campaign to skills.sh and surge.sh, and neither had replied when the analysis was published.

## Why it matters for your business

If you or your developers use AI coding agents, treat a skill like any other software from the internet. Install counts and high rankings say little about safety. Take skills only from authors you know, read SKILL.md and the scripts before installation, and set the agent to ask before it runs commands.

On Windows machines where unknown skills were installed, look for dxgibudget.exe or icmhost.exe in the %LOCALAPPDATA% folder. If you find either, the advice is to change passwords, end all sessions, replace API tokens, treat crypto wallets as compromised and consider reinstalling Windows. Do the password changes from a different, clean computer.

Source: [The Hacker News](https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html)
