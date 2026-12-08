---
title: "Ubuntu 26.04 splits its 600MB firmware package into 17"
description: "Vendor packages should make firmware updates smaller."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, distros]
date: 2026-02-16 02:45
---

Ubuntu 26.04 LTS will split its huge linux-firmware package into 17 smaller packages, one for each group of hardware vendors, so that firmware updates download only what has changed. OMG! Ubuntu reported the change on 16 February 2026. The split has already landed in the resolute archive used to build the release.

## Why the package grew too big

The linux-firmware package contains the binary firmware that many devices, from Wi-Fi cards to graphics chips, need to work under Linux. It has grown to more than 500 MB to download, and over 600 MB in Ubuntu 25.10, and it can take up about 1 GB of disk space once installed. Because it was one package, even a small change, such as a typo fix in the Intel wireless firmware, meant that every Ubuntu user had to download the whole thing again.

## The new packages

The 17 new packages are:

- linux-firmware-amd-graphics, -intel-graphics, -nvidia-graphics and -qualcomm-graphics,
- linux-firmware-intel-wireless, -broadcom-wireless, -marvell-wireless and -qualcomm-wireless,
- linux-firmware-intel-misc, -qualcomm-misc and -misc,
- linux-firmware-mediatek and -realtek,
- linux-firmware-mellanox-spectrum, -netronome, -qlogic and -marvell-prestera.

The last group covers specialised hardware such as Mellanox and Netronome network cards, which are mostly used in enterprise data centres. Most of the sub-packages stay installed by default, and linux-firmware remains as a meta-package that pulls in all of them. The benefit comes with updates, because only the packages whose firmware changed need to be downloaded.

## Easier on the servers too

The change closes a Launchpad bug filed in 2022. Canonical engineer Juerg Haefliger also pointed to a problem with security updates: firmware security fixes used to land in the -security repository, which is not mirrored across many servers, so large updates led to "the whole world hitting a single server at the same time." Smaller, targeted packages reduce that load.

## When it arrives

If no major problems turn up, the split will be in place when Ubuntu 26.04 LTS is released in April 2026. Users will not need to do anything, because the meta-package keeps existing installs working. Those who want a leaner system, such as server administrators, can remove the firmware packages for hardware they do not have.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/ubuntu-26-04-firmware-split), 16 February 2026
