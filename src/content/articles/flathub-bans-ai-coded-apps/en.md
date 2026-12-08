---
title: "Flathub bans apps with AI-generated code"
description: "Mature, well-maintained projects are exempt from the new policy."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, open-source, ai]
date: 2026-06-01 20:15
---

Flathub, the main app store for Flatpak applications on Linux, has banned new apps built with AI-generated code, as well as submissions automated with AI. OMG! Ubuntu reported on 1 June 2026 that the new policy says "applications containing AI-generated or AI-assisted code, documentation, or other content are not allowed."

## What the rule covers

Apps are submitted to Flathub through pull requests on GitHub. Under the new policy, no part of that process may be automated with AI. That includes the manifest that describes how an app is built, its metadata, patches, build scripts and the pull request itself.

There are exceptions. "Mature, well-maintained projects" may include AI-generated code and may use AI tools when preparing and handling submissions. The rule is not retroactive, so apps already on Flathub that were written with AI help are not affected.

## Why Flathub made the change

The policy was announced by Flathub's Bart Piotrowski, who explained the reasons in a post on Mastodon. Piotrowski cited bad experiences with entitled submitters. According to OMG! Ubuntu, the rule is meant to stop low-effort "slop" that clogs the queue for volunteer reviewers, to keep hosting costs down and to help users find quality software. Flathub has already closed a number of pull requests on GitHub with the label "AI Slop."

Piotrowski also admitted to reservations about the policy, noting that "LLMs are inevitable."

## The question of exceptions

How the exceptions are handled is the key question. Piotrowski says signs such as community engagement, a regular release cadence and continuous integration show that a project is not one-shot software thrown together with an AI tool. OMG! Ubuntu's author, who is sceptical of so-called vibe-coded apps, notes that the process for granting an exception is still unclear.

## What it means

Flathub has become the default source of desktop apps for many Linux distributions, so its rules carry weight. Developers of apps built largely with AI can still distribute them through other channels, such as the Snap Store or their own websites. The move also adds to a wider debate in open source about how to handle the growing number of AI-generated contributions, which can overwhelm the volunteers who review them.

Piotrowski's [Mastodon post](https://social.treehouse.systems/@barthalion/116657011366876079) explains the reasoning.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/flathub-bans-ai-coded-apps), 1 June 2026
