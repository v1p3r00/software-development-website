---
title: "Ubuntu 26.04 drops the Software & Updates tool"
description: "Some of its settings move elsewhere."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, distros]
date: 2026-02-10 07:45
---

Ubuntu 26.04 LTS will no longer include the Software & Updates tool in its default desktop installation. OMG! Ubuntu reported the change on 10 February 2026. According to the developers, many of the tool's features are "dangerous or too complex" for regular users.

## Why it is going

The main concern is a setting that lets users switch off access to Ubuntu's main software repositories with one click. If a user toggles it by accident, the system can stop receiving updates, and many users would not know how to fix it. Removing the tool also means Canonical no longer has to maintain this GTK3-based program for the whole life of the 26.04 release, which now runs for up to 15 years with paid support.

The change concerns Software & Updates, the settings tool for repositories, drivers and update behaviour, not Software Updater, the program that installs updates.

## Where its features go

According to Canonical's Jean-Baptiste Lallement, the Ubuntu Pro subscription options have moved to the Security Center app, which is distributed as a snap. Users who need to add PPAs, manage repositories, choose a download mirror or change how updates are handled can still do so.

The command line package software-properties-common stays, so add-apt-repository and other terminal tools work as before. The graphical tool, software-properties-gtk, remains in Ubuntu's main repository and can be installed with apt install software-properties-gtk. Systems upgraded from earlier releases keep the tool, and Ubuntu flavours can still include it in their default installs.

## What users should know

Ubuntu 26.04 is still in development, and plans can change before the April 2026 release, OMG! Ubuntu notes. For most desktop users the change will go unnoticed, because updates and app installs run through Software Updater and the App Center. More experienced users who rely on PPAs or third-party repositories will need to install the old tool themselves or use the terminal.
Also reported by: [Launchpad bug 2140527](https://bugs.launchpad.net/ubuntu/+source/software-properties/+bug/2140527)

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/ubuntu-26-04-drops-software-and-updates-gui), 10 February 2026
