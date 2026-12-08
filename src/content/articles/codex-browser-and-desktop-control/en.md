---
title: "OpenAI's Codex can now use a browser and a desktop in the cloud"
description: "Codex can build, test and debug web apps in Codex Cloud and keeps working after you close your laptop."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Program code on a computer monitor"
coverCredit: "Photo: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [ai-news, developer-tools]
date: 2026-12-19 16:00
---

OpenAI's coding agent Codex can now control a web browser and a desktop inside Codex Cloud, The Decoder reported on 1 December. OpenAI announced the feature on X. It lets Codex build new features or reproduce bugs and then check its own work by actually using the software, the way a human tester would.

## How it works

Codex runs these tasks on a virtual machine hosted by OpenAI, so the work continues after the user closes their laptop. Users can watch Codex work in real time, try the finished web app through a private preview link or connect to the virtual machine directly over SSH. In a demo, Codex built a 2D fighting game and tested it in a browser window sized like a smartphone screen. In another example aimed at support teams, Codex received a customer's build and the steps to reproduce a problem, and then diagnosed the bug using the browser and desktop.

Plus, Pro and Business customers can start a standard environment without connecting a code repository, from the web or from the desktop app. According to OpenAI's documentation, browser and desktop access is not available for every cloud task.

## Part of a broader build-out

OpenAI first showed reusable cloud environments for Codex at its DevDay event in late September 2026. Since then, Codex Cloud has added support for GitLab and GitHub Enterprise Cloud repositories, access to internal databases through Tailscale and short-lived credentials through OIDC, a standard for secure logins between services. On local machines, Codex has been able to use the computer since April 2026.

The change brings Codex closer to tools that do the whole loop of software work: write code, run it, look at the result and fix what is wrong. Rival coding agents from Anthropic, Google and the Cursor team, now Grok Build, have been adding similar abilities to run and test apps on their own.

Source: [The Decoder](https://the-decoder.com/codex-gains-browser-and-desktop-control-letting-it-build-and-test-web-apps-autonomously/), 1 December 2026
