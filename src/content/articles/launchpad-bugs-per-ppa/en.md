---
title: "Launchpad lets users file bugs against individual PPAs"
description: "Personal package archives now have their own bug trackers."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, dev]
date: 2026-10-26 01:45
---

Launchpad, Canonical's development platform for Ubuntu, now lets users file bugs against personal package archives (PPAs). Until now, a bug in software installed from a PPA could only be reported against the package in Ubuntu's own repositories. İlker Emre Koç of Canonical announced the change on the [Ubuntu Discourse forum](https://discourse.ubuntu.com/t/bug-tracking-for-ppas-is-now-available-in-launchpad/90034), and OMG! Ubuntu reported it on 25 October 2026.

## What a PPA is

A PPA is a software repository that a developer or team hosts on Launchpad. Ubuntu users add PPAs to get newer versions of programs, test builds or software that is not in the official archive at all. PPAs are widely used, from graphics drivers to desktop apps, but they are not always run by the upstream project. Different PPAs can also ship different versions of the same program.

## How bug tracking works now

Developers and users open a PPA's page on Launchpad and select "View bugs". A report can target:

- the whole PPA
- one source package in it
- a build for a specific Ubuntu version

The announcement gives an example. A user installs a newer version of a text editor from a testing PPA and it crashes. Before this change, the user could only file the bug against the editor in the Ubuntu repository, which wrongly suggested that the repository version was broken. Now the bug goes to the PPA where the faulty build came from.

## Why it matters

The change sends bugs to the people who actually built the package. According to OMG! Ubuntu, this should "reduce the burden of triaging and fixing bugs" for Ubuntu developers and packagers, who previously had to sort out reports about versions they never shipped. PPA maintainers also get a proper place to collect reports instead of relying on email or external issue trackers.

## Other Launchpad changes

The article also mentions two other plans. Launchpad's blueprints feature, used for planning work, will be retired at the end of the Ubuntu 27.10 cycle because few people use it. Canonical is also considering a "modern, purpose-built translation platform" built on top of Launchpad to replace the current translation tools.

Launchpad has been Ubuntu's central development platform since the project began in 2004, and it hosts both the official archive builds and thousands of PPAs. Documentation for PPAs is available on the [Ubuntu documentation site](https://ubuntu.com/docs/launchpad/user/reference/packaging/ppas/ppa/).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/launchpad-ppa-dedicated-bug-tracker), 26 October 2026
