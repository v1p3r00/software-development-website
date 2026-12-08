---
title: "Ubuntu minimal cloud images lost xxd by accident"
description: "Removing pollinate changed the dependency chain, after curl went missing the same way in August."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, distros, devops]
date: 2026-09-22 05:15
---

Ubuntu 26.04 LTS minimal cloud images briefly lost the `xxd` command-line tool by accident, the second such removal after `curl` went missing in August. Canonical has now restored both tools to the 26.04 images. OMG! Ubuntu reported the issue on 22 September 2026.

## What went missing and why

`xxd` is a small utility that shows the contents of a file as hexadecimal and can convert hex back into binary. It is widely used in scripts and for debugging. The removal was a side effect of another change. Canonical dropped `pollinate`, a tool that fetched extra randomness at boot to seed the system's random number generator. That changed the dependency chain in the image seed, so packages that had only been pulled in through `pollinate` were removed as well, including `xxd`.

The same kind of chain reaction had removed `curl` from the minimal images in August.

## How serious it was

`xxd` is not needed to run the operating system, and it remained installable from the Ubuntu archive with `apt`. OMG! Ubuntu points out, however, that a missing tool is easy to miss on headless servers until a script fails, and some environments do not allow installing packages at all. For automated cloud deployments that expect a tool to be present, a silent removal can break workflows.

## The fix

The problem was tracked as Launchpad bug 2164946 in the cloud-images project. Canonical restored `xxd` and `curl` to the 26.04 LTS minimal cloud images, saying it did not "want to regress people that got used to rely on it being present."

For Ubuntu 26.10, the situation is different. Canonical has intentionally removed `xxd` from the minimal images there, although it remains available in the archive. Users who depend on it in 26.10 minimal images will need to install it explicitly.

## Why it matters

Minimal cloud images are meant to be as small as possible, which reduces attack surface and boot time. But changes to what they include can break scripts that assume a tool is always there. The episode shows why it is safer for deployment scripts to install every tool they need explicitly instead of relying on the default contents of an image, especially on LTS releases that run for years.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/ubuntu-server-xxd-missing), 22 September 2026
