---
title: "Ubuntu plans a separate firmware package for newer kernels"
description: "linux-firmware-hwe should stop new firmware from breaking machines on the older GA kernel."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, distros, kernel]
date: 2026-10-28 01:15
---

Ubuntu is moving ahead with a plan for a separate firmware package for its hardware enablement (HWE) kernels. The new `linux-firmware-hwe` package is meant to stop firmware updates intended for newer kernels from breaking systems that run the original kernel of an LTS release. OMG! Ubuntu reported on the progress on 27 October 2026.

## The problem

Each Ubuntu LTS release ships with a general availability (GA) kernel. Over the following years Canonical also offers newer HWE kernels so that the LTS release can support new hardware. Those newer kernels often need newer firmware, the small binary programs that run inside graphics cards, Wi-Fi chips and other devices. So far there has been one `linux-firmware` package for everyone.

That caused trouble on Ubuntu 24.04 LTS. A firmware backport for its Linux 7.0 HWE kernel led to at least two AMD regressions for users who stayed on the 6.9 GA kernel. Canonical engineer Juerg Haefliger summed up the risk in a mailing list post: "Old kernel with new firmware is not a combination that firmware vendors typically test."

## The proposal

Haefliger posted the plan to the ubuntu-devel mailing list on 11 September 2026. HWE kernels will depend on a new `linux-firmware-hwe` package, which pulls in HWE versions of all firmware subpackages. Systems that only run the GA kernel keep the regular firmware set. According to the post, "This will prevent regressions for GA-only users." Canonical will continue to deliver targeted fixes to both sets for their support periods.

There is a limitation. Only one of the two firmware packages can be installed at a time. On a machine with both a GA and an HWE kernel, all kernels load the HWE firmware, so booting the GA kernel can still run into firmware problems. Fully separate firmware directories for each kernel would fix that, but the post calls that approach non-trivial and it is not planned for now.

## Timeline

- Ubuntu 26.10 is the first release where firmware packages are built as HWE versions
- the change is tracked in Launchpad bug 2170922
- Ubuntu 26.04 LTS is due to get the HWE firmware as a backport in early 2027, before its first HWE kernel arrives

## Why it matters

LTS users choose Ubuntu for stability. The split means people who stay on the original kernel should no longer get firmware changes meant for kernels they do not use, while users on newer hardware still get current firmware.

Also reported by: [It's FOSS](https://itsfoss.com/news/ubuntu-core-desktop-firmware-hwe/)

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/ubuntu-firmware-hwe-effort-moving-forward), 28 October 2026
