---
title: "Ubuntu 26.04 is coming to SpacemiT's K3 RISC-V chip"
description: "The RVA23 chip is backed by Canonical."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, hardware, risc-v, linux]
date: 2026-02-06 19:45
---

Chinese chipmaker SpacemiT and Canonical have announced that Ubuntu 26.04 LTS will run on SpacemiT's new K3 RISC-V processor, one of the first chips on sale that meets the RVA23 standard. OMG! Ubuntu reported the deal on 6 February 2026. The older SpacemiT K1 also gets official support, but only for Ubuntu 24.04 LTS.

## The K3 chip

The SpacemiT K3 has eight cores running at up to 2.4 GHz, up to 60 TOPS of AI computing power and support for up to 32 GB of LPDDR5 memory. SpacemiT uses its own RISC-V core designs, which it says integrate AI computing capabilities into the CPU cores themselves. Most importantly for Ubuntu, the K3 complies with RVA23, a profile that defines a common set of RISC-V extensions that operating systems can rely on.

## Why RVA23 matters

In 2025 Canonical raised the baseline for Ubuntu's RISC-V builds to RVA23. This means newer Ubuntu releases only run on chips that support the extensions in that profile, including vector instructions. The previous SpacemiT K1, an eight-core RISC-V processor with 2 TOPS of AI compute and up to 16 GB of LPDDR5, does not support RVA23 and therefore cannot run newer Ubuntu releases. As part of the deal, it gets official support for Ubuntu 24.04 LTS instead.

"Ubuntu is one of the most popular Linux distributions globally," said Sun Yanbang, president of SpacemiT.

## When it arrives

Ubuntu 26.04 LTS for the K3 is due when the release officially comes out in April 2026. The announcement did not name specific boards or devices that will use the K3.

## What it means

RISC-V is an open instruction set that anyone can use without paying licence fees, and it has grown fastest in embedded devices and microcontrollers. Desktop-class chips with enough performance and a stable software base have been rare. A chip that meets RVA23 and has official support from a major distribution makes it easier for developers to build and test software for RISC-V on real hardware.
Also reported by: [Ubuntu blog](https://ubuntu.com//blog/spacemit-announces-availability-of-ubuntu-on-k3-k1-series)

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/spacemit-k3-rva23-ubuntu-26-04-lts), 6 February 2026
