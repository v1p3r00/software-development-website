---
title: "Convey is a GTK4 fork of the Geary email app"
description: "It adds a libadwaita interface and support for Microsoft 365 accounts."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, open-source, apps]
date: 2026-09-20 04:45
---

Convey is a new email client for Linux that continues the work of Geary, the GNOME email app. It moves the interface to GTK4 and libadwaita and adds support for Outlook and Microsoft 365 accounts through Microsoft Graph. OMG! Ubuntu wrote about the project on 20 September 2026.

## Why a fork

Geary still installs and works, but it is no longer actively maintained. Its last stable release, version 46, came out in May 2024, and development had slowed well before that. OMG! Ubuntu calls Convey a continuation of Geary rather than a tribute: it is a hard fork that builds on Geary's code. The developer publishes the code on GNOME's GitLab under the name donnybeelo. The Flathub listing states that Convey is "not affiliated with or endorsed by the GNOME Foundation."

## What is new

The visible change is the interface. Convey uses GTK4 and libadwaita, so it fits current GNOME desktops better than Geary's older GTK3 look. It keeps what Geary users liked: conversation threading and the three-pane layout.

Under the hood, Convey adds a Microsoft Graph backend, so Outlook and Microsoft 365 accounts can be added directly. The plugin architecture has been updated and uses newer GNOME security and cryptography libraries.

Version 50.0 adds several practical features. Folders can be created, renamed and deleted from the sidebar. The keyboard can move between panes. Message colours follow the system dark mode setting. The address completion dropdown can be navigated with the keyboard.

## AI assistance

OMG! Ubuntu notes that Convey's code shows signs of AI assistance, although neither the repository nor the Flathub listing mentions it. The article itself carries an "LLM Assisted" label on that point. For users, the practical question is how well the project is maintained over time.

## How to get it

Convey is available on [Flathub](https://flathub.org/en/apps/net.donnybeelo.Convey) under the ID net.donnybeelo.Convey, and the source code is on [GNOME GitLab](https://gitlab.gnome.org/donnybeelo/convey).

## Why it matters

Linux has few modern desktop email clients, and Geary's slowdown left GNOME users without an active native option. Convey, along with another new client called Postcard that also draws on Geary, tries to fill that gap. Support for Microsoft 365 matters for people who use Linux at work, where Exchange accounts are common.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/convey-geary-email-client), 20 September 2026
