---
title: "Ubuntu 26.04 lets you hide sudo password asterisks with a shortcut"
description: "sudo-rs shows feedback by default, and a key combination turns it off."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, distros, security]
date: 2026-04-02 19:15
---

Ubuntu 26.04 LTS users who prefer typing their sudo password in silence can switch the asterisks off with a single key. An update to sudo-rs, the Rust rewrite of sudo that Ubuntu ships by default, lets you press Tab while entering the password to hide the input feedback. OMG! Ubuntu reported the change on 2 April 2026, a few weeks before the final 26.04 release.

## Asterisks by default

Ubuntu switched from the classic sudo to sudo-rs in Ubuntu 25.10. For 26.04 LTS the developers went further and made sudo-rs show an asterisk for every typed character. OMG! Ubuntu called this the end of "nearly 40 years of learned (and confusing) behaviour," because traditional sudo prints nothing at all while you type.

The silence was never an accident. Asterisks reveal how long a password is to anyone looking over your shoulder or watching a screen share. Some users raised that concern when the new default was announced, and the sudo-rs project discussed an "escape hatch" for them in its GitHub issue tracker.

## How the Tab toggle works

The new update adds that escape hatch. Press Tab at any point during password entry, before typing or partway through, and sudo-rs stops printing asterisks and shows a `(no-echo)` message. A patch makes sure the Tab key itself is not counted as a character of the password.

The update was uploaded to the Ubuntu 26.04 archive in the week of the article and arrives through the Software Updater or `apt`. It does not apply to Ubuntu 25.10, which keeps the silent behaviour.

## Turning the asterisks off for good

The toggle only affects the current prompt. Administrators who want the old, fully silent behaviour on every prompt can still restore it with a change in the sudoers configuration.

## Why it matters

The small change shows how sensitive long-standing defaults are. Asterisks make sudo friendlier for newcomers, who often think their keyboard has stopped working at a silent prompt. Experienced users and people who present their screens get a quick way back to the old behaviour without editing configuration files.

Related links: the [sudo-rs GitHub issue](https://github.com/trifectatechfoundation/sudo-rs/issues/1487) where the escape hatch was discussed.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/04/sudo-rs-password-feedback-toggle), 2 April 2026
