---
title: "Linux Mint shows its new Cinnamon lock screen"
description: "It can display battery, media controls and notifications."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, distros]
date: 2026-03-04 19:15
---

Linux Mint has shown a redesigned lock screen and screensaver for its Cinnamon desktop, built directly into Cinnamon and compatible with Wayland. Project lead Clement Lefebvre described the work in the project's February 2026 monthly news, posted on 4 March 2026, and OMG! Ubuntu covered the designs the same day.

## What the new lock screen shows

According to the designs, the new lock screen displays the battery level, the time and date, media player controls and the number of unread notifications. From the lock screen, users can turn on the on-screen keyboard, unlock with a fingerprint and open the user switcher.

## Why Mint rebuilt it

Until now, locking in Cinnamon was handled by a separate package, cinnamon-screensaver, which ran as its own process. It was written in Python and C, used GTK and was designed for Xorg. "The new screensaver isn't a separate process. It's Cinnamon itself handling things directly," the Mint blog said. That means it uses the same interface toolkit and widgets as the rest of the desktop, with a native look and smoother transitions between the desktop and the lock screen. It also lets the team leave behind code inherited from the GNOME 2 era.

The old screensaver did not work on Wayland. "With this new screensaver, the next Cinnamon release will be Wayland compatible," the post said. Linux Mint still defaults to an Xorg session, and the blog made clear that switching the default to Wayland is a separate question. OMG! Ubuntu wrote that Lefebvre wants to keep that option on the table without rushing it.

## Safety first

The team fixed a long-standing bug in which the session could appear briefly before the lock screen on resume or when a laptop lid was opened. It traced the problem to a rendering issue when power saving turns off the screen and Xorg fails to render frames. The fix covers the new screensaver and was also backported to the old one. A separate process still hides the screen if the screensaver crashes, so the session stays locked. The new lock screen will be tested in both Xorg and Wayland sessions to catch edge cases that could expose screen contents.

"They need to look good, they need to work well, and they cannot under any circumstance fail to protect the user's privacy," Lefebvre wrote about screensavers.

## When it arrives

The next Cinnamon release will ship the new screensaver with the same settings and keep the old one as a fallback. The release after that will drop the old screensaver and simplify when and how the screen locks. The new lock screen will reach users in Linux Mint 23, due later in 2026 and based on Ubuntu 26.04 LTS, and in other distributions that package the new Cinnamon.
Also reported by: [The Linux Mint Blog](https://blog.linuxmint.com/?p=5010)

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/linux-mint-cinnamon-lock-screen-screensaver), 4 March 2026
