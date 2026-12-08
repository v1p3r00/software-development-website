---
title: "Ubuntu runs experimentally on Nvidia RTX Spark Arm laptops"
description: "Canonical released a concept image based on Ubuntu 26.04 that is not ready for production and has issues such as unreliable suspend."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Nvidia headquarters in Santa Clara, California"
coverCredit: "Photo: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-news, linux, distros, hardware]
date: 2026-12-01 23:45
---

Canonical has released an experimental Ubuntu image for laptops built on Nvidia's RTX Spark, a new class of Arm-based machines that ship with Windows 11 on Arm. Joey Sneddon reported on the release for OMG! Ubuntu on 1 December 2026.

## What RTX Spark is

RTX Spark laptops are made by ASUS, Dell and HP. The chip combines up to 20 Arm CPU cores with an integrated Nvidia Blackwell GPU with up to 6,144 CUDA cores. CPU and GPU share up to 128 GB of LPDDR5X memory with bandwidth of up to 300 GB/s. For comparison, OMG! Ubuntu notes that a desktop RTX 5070 has 672 GB/s. The large shared memory lets bigger AI models run locally than would fit in a typical laptop GPU.

## The Ubuntu image

The image is based on Ubuntu 26.04 and is described as a concept. Canonical says plainly that it "isn't production ready." Known issues include unreliable suspend. Users are told to update the RTX Spark firmware from the preinstalled operating system before installing Ubuntu.

By default, half of the system memory is reserved for the GPU. Canonical provides a "carve out" script that changes this split to make the most of the unified memory. The install steps are in Canonical's [RTX Spark install guide](https://ubuntu.com/docs/nvidia-workstation/how-to/rtx-spark/), and the [known issues list](https://ubuntu.com/docs/nvidia-workstation/reference/rtx-spark-known-issues/) tracks what does not yet work.

## An AI model as a snap

Canonical has also packaged Nvidia's Nemotron Bolt as a snap. It is an open mixture-of-experts model for AI agents that run on the device. It is tuned for RTX Spark but runs on other hardware too. It is installed with `sudo snap install nemotron-3-5-bolt`, is a 22 GB download, and according to Nvidia is designed to fit in 24 GB of memory.

## Why Ubuntu

OMG! Ubuntu says Ubuntu support was expected. Many developers use Ubuntu for CUDA work, Canonical and Nvidia have a long-running partnership, and Nvidia's DGX Spark desktop already runs DGX OS, which is based on Ubuntu. For developers who want a portable machine with a large pool of GPU memory for AI work, Linux on RTX Spark could become more attractive than Windows once the support matures.

Also reported by [Canonical](https://ubuntu.com//blog/ubuntu-on-nvidia-rtx-spark).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/12/ubuntu-nvidia-rtx-spark-laptops), 1 December 2026
