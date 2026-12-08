---
title: "Ubuntu 26.04 shows asterisks when you type a sudo password"
description: "Canonical patches sudo-rs, ending a 40-year-old habit of silent input."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, distros, security]
date: 2026-02-27 00:45
---

Ubuntu 26.04 LTS will show an asterisk for every character typed at a sudo password prompt, breaking with the long Unix habit of giving no visual feedback at all. OMG! Ubuntu reported the change on 26 February 2026. Canonical cherry-picked a patch from the upstream sudo-rs project that turns on password feedback by default.

## What changed

Ubuntu replaced the classic sudo with sudo-rs, a rewrite of the tool in the Rust programming language, in Ubuntu 25.10. That release still kept the password prompt silent. In 26.04, typing the password at a sudo prompt prints an asterisk for each character, through the sudoers option pwfeedback, which is now on by default. The classic sudo package, known as sudo-ws, is not affected and still behaves the old way.

## Why sudo stayed silent for decades

Hiding all feedback was a security measure. Someone looking over a user's shoulder could not count keystrokes and estimate how long the password is.

The sudo-rs developers call the security benefit of this "infinitesimal" and say the silent prompt confuses more people than it helps. New users often meet sudo as the first program they have seen that shows nothing at all while they type a password, and many assume the keyboard has stopped working. OMG! Ubuntu also pointed out that for most people the sudo password is the same as their login password, which is already shown as dots on the graphical login screen, in full view of anyone watching. According to the site, Ubuntu's developers agree with the upstream reasoning.

## Pushback

Not everyone welcomed the change. A user filed a bug report on Launchpad titled "sudo-rs echos * for every character typed breaking historical security measures older than I am." Ubuntu marked the report "Won't Fix." The upstream sudo-rs project has not changed its position either, noting that few password fields on Linux hide all feedback by default.

## How to turn it off

Users who prefer the silent prompt can restore it. Open the sudoers file with the command sudo visudo and add the line Defaults !pwfeedback. After saving, sudo again prints nothing while the password is typed.

## When it arrives

The change is part of Ubuntu 26.04 LTS, codenamed Resolute Raccoon, due on 23 April 2026. Because it is a long-term support release, the new behaviour will reach many servers and desktops that upgrade over the following years, which is why the small change has drawn unusual attention.
Also reported by: [Launchpad bug 2142721](https://bugs.launchpad.net/ubuntu/+source/rust-sudo-rs/+bug/2142721)

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/ubuntu-26-04-sudo-password-asterisks), 26 February 2026
