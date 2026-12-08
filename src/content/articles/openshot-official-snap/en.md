---
title: "OpenShot video editor is now an official Snap"
description: "It can be installed from the Snap Store, App Center or the command line."
cover: "/images/library/lib-creative-video-edit-2/cover.webp"
coverAlt: "Film students editing at their workstations"
coverCredit: "Photo: Faculty of Dramatic Arts in Belgrade / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Editing_Department_of_Faculty_of_Dramatic_Arts_in_Belgrade,_students_work_(1).jpg"
tags: [it-news, creative-tools, video-production, linux]
date: 2026-09-23 01:15
---

The OpenShot video editor is now available as an official Snap package on the Snap Store. The Snap went live on 22 September 2026 and installs on all supported Ubuntu releases from the App Center or with `sudo snap install openshot-qt`. OMG! Ubuntu reported on it on 23 September 2026.

## What users get

The Snap brings OpenShot 4.0, released in August 2026. That version added colour grading tools, better multitrack recording and deeper integration with the cloud-based ComfyUI AI service. According to OpenShot developer Jonathan Thomas, the Snap's name may change to simply `openshot`, and approval for automatically connecting some permissions is still pending.

## Permissions to set

Because Snaps run in a sandbox, OpenShot does not get access to the microphone, webcam or removable drives by default. Users can grant these in Settings, Apps, OpenShot, or with `snap connect` commands for the audio-record, camera and removable-media interfaces. Without them, recording voice-overs or importing footage from an external drive will fail.

## Other ways to install

OMG! Ubuntu notes that the Snap's main advantage is giving users of older LTS releases a current version, where the system's older Qt libraries can block the PPA packages. Ubuntu's own archive still carries OpenShot 3.4, even in Ubuntu 26.10. The long-standing PPA continues to provide updates for people who avoid Snaps, and there is also an official AppImage. A Flathub package exists but is unverified and had not been updated to 4.0 when the article was written.

## Why it matters

OpenShot is one of the most approachable free video editors on Linux, used by beginners, teachers and hobbyists. Distribution has long been a weak point for Linux desktop apps, with many users stuck on old versions from their distribution's archive. An official Snap, maintained by the project itself, means Ubuntu users can get new features soon after release without adding third-party repositories. For the project, one package that works across several Ubuntu versions also reduces the work of supporting many different library combinations.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/openshot-video-editor-snap), 23 September 2026
