---
title: "Ubuntu improves runtime permission prompts for snaps"
description: "Users can now grant system and hardware access when an app asks for it."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, distros, privacy]
date: 2026-05-07 15:15
---

Ubuntu's permission prompts for snap apps have become less frequent, more flexible and now cover the microphone. Canonical's Oliver Calder described the changes in a post on Ubuntu Discourse on 6 May 2026, and OMG! Ubuntu reported on them on 7 May. The feature, which lets users grant apps access to files and hardware while they run, ships in an Ubuntu LTS release for the first time with Ubuntu 26.04, though it is still experimental.

## How prompting works

Snap apps normally connect to certain interfaces automatically. The `home` interface gives access to files and folders in the user's home directory, and `camera` gives access to the webcam. With prompting switched on, the user has to approve such access explicitly.

Technically, AppArmor intercepts any operation for which no allowing rule exists and passes it to snapd. Snapd checks whether a matching rule already exists. If not, it asks the prompting client to show a dialog, then turns the user's answer into a new rule.

## What is new in Ubuntu 26.04

Prompts appear less often and give users more control. A request can be allowed or denied, and users can choose how long the permission lasts. In some cases access can be narrowed to specific folders, for example an image editor that may only read PNG files in one subfolder of the Pictures directory. The dialogs have been redesigned, and new AppArmor features allow better "Allow once" and "Deny once" answers.

Apps can now also ask for microphone access through the `audio-record` interface. This required changes to WirePlumber, the audio session manager, which queries snapd directly when an app wants to record sound.

The feature has developed step by step. Prompting for the `home` interface arrived in Ubuntu 24.10. Ubuntu 25.04 brought fewer repeated prompts and rules that survive snapd restarts, and Ubuntu 25.10 added camera prompts and temporary rules that expire on logout.

## How to try it

The feature is off by default. On Ubuntu 26.04 LTS, users enable it in the Security Center app with the option that requires apps to ask for system permissions. On Ubuntu 24.04 LTS they first install the Security Center snap. Because the prompting client itself is a snap, the improvements also reach Ubuntu 24.04 and 25.10. Granted permissions can be managed later in Security Center.

## Limits

Prompts apply only to snap apps. Deb packages are confined by AppArmor without prompts, and Flatpak apps use XDG portals. Prompting only filters access the app's interface would otherwise allow automatically, it does not grant new rights. Canonical plans to add more features over the coming release cycles and to send the kernel parts upstream.

Also reported by: [Ubuntu Discourse](https://discourse.ubuntu.com/t/permissions-prompting-a-deep-dive/81785)

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/05/ubuntu-snap-prompting-client-improved), 7 May 2026
