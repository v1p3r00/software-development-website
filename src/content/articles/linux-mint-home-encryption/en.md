---
title: "Linux Mint 23 will let you encrypt home folders after install"
description: "A new Users section arrives in the admin tool."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, distros, security]
date: 2026-02-15 04:15
---

Linux Mint 23 will let administrators encrypt the home folder of a user account after installation, through a new Users panel in Mint's System Administration tool. OMG! Ubuntu reported the plan on 15 February 2026, based on a post by Mint project lead Clement Lefebvre. Until now, home folder encryption was only offered during installation.

## A new Users panel

The Users panel is part of mintsysadm, Mint's System Administration tool. When an administrator creates a new account, the panel can turn on encryption for that user's home directory, using ecryptfs. This lets families or small offices that share a computer protect each person's files, even if the system was installed without encryption.

The panel also lets people edit their own account details without help from an administrator. It supports taking an account picture with a webcam, and the default avatars are now drawn sharply on HiDPI screens.

## Why Mint builds its own tool

Lefebvre explained why Mint is writing its own user management instead of relying on the tools that desktop environments provide. He called it a "pity" that many Linux desktops "have come up with their own tools" for managing users. In his view, user management is "typically an area which belongs to distributions" and cannot be properly handled by desktops. "As a result these tools lack support for a lot of new use cases and they're not well maintained," Lefebvre wrote.

## When Mint 23 arrives

Linux Mint 23 is expected later in 2026. The project has also been discussing a slower release cadence to give developers more time for larger changes like this one.

## What it means for users

Encryption of the home folder protects personal files if a laptop is lost or stolen, because the data cannot be read without the user's password. Until now, Mint users who skipped encryption at install time had to reinstall or set it up by hand from the command line. A graphical option in the admin tool makes the feature reachable for less technical users, which is the audience Mint mainly targets.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/linux-mint-23-user-accounts-system-administration), 15 February 2026
