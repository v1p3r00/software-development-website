---
title: "Linux man-pages maintainer stops work after funding falls short"
description: "Alejandro Colomar is pausing work on the Linux manual pages and the shadow project after the number of sponsors fell from five to three."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Stickers and pins about Linux and free software on a table"
coverCredit: "Photo: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-news, linux, open-source, funding]
date: 2026-12-29 07:41
image: /articles/linux-man-pages-no-funding/share.jpg
---

Alejandro Colomar, who maintains the Linux man-pages project, announced on December 24, 2026 that they will "temporarily and indefinitely stop working" on it. The reason is money. The same decision covers shadow, a set of tools that manage user accounts on Linux.

"I cannot sustain this work economically any more," Colomar wrote on the Linux kernel mailing list.

## What the two projects do

Man-pages are the manual that opens when you type `man` and the name of a function in a terminal. This project describes the interfaces of the Linux kernel and of the GNU C library, the layer that most programs use to talk to the system. Programmers rely on it to learn what a call does and which errors it can return.

Shadow supplies commands such as `useradd`, which creates a user, and `pwck`, which checks password files. A mistake in such tools can have security consequences.

## How the funding shrank

Several companies had sponsored the work for two years. Payments started at the lower end of what Colomar had proposed and were supposed to rise later. They stayed the same, while inflation reduced their value.

Then the number of sponsors dropped from five to three. That left the total "significantly below reasonable levels." Renewing the agreement takes months each year, and the outcome is never certain. The reports we read do not say which two sponsors left.

A second source of income also dried up. Google had paid for safety improvements in shadow through its patch rewards programme, but it no longer counts the project as part of that programme. In June 2026 Google's open source blog had named the company as a sponsor of the man-pages work.

According to the message, the Sovereign Tech Agency has not answered sponsorship requests so far. The Linux Foundation has not been a sponsor either, although it helped to handle the agreement with those who were.

## What happens to the projects

The announcement concerns one person's work, and neither project has been closed. RuntimeWire notes that the authors' file of shadow lists three other people: Serge E. Hallyn, Christian Brauner and Iker Pedrosa. On kernel.org Michael Kerrisk is still named as the maintainer of man-pages, with Colomar as co-maintainer since 2020. It is not clear who will do the daily work now.

Nothing changes on your computer. The manual pages you have installed stay where they are, and distributions will go on shipping them. The effect would come slowly, if descriptions of new kernel functions arrive late or errors in the text remain uncorrected.

Colomar has left the door open and invites companies to get in touch: "I'd welcome an offer to sponsor my work here."

## Why it matters for your business

Almost every server and cloud service depends on small projects like these, and many are looked after by one or two people. You notice them only when something stops.

If your company develops for Linux, find out which open source parts your product cannot do without and who maintains them. Regular payment, even a modest one, helps more than a single donation, because the maintainer can plan with it. Paid working time counts too. A developer on your team who corrects a manual page they have just used gives something back in an hour.

If you use shadow in your own system images, follow its security notices more closely in the coming months.

Sources: [Linux kernel mailing list](https://lkml.iu.edu/2612.3/01083.html), [RuntimeWire](https://runtimewire.com/article/linux-man-pages-maintainer-stops-work-as-sponsors-fall-from-five-to-three)
