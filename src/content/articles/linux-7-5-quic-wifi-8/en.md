---
title: "Linux 7.5 takes its first step toward built-in QUIC and expands Wi-Fi 8 support"
description: "The networking update for Linux 7.5 merges the groundwork for QUIC in the kernel. Programs cannot use it through sockets yet, as that part is under review."
cover: "/images/library/lib-network-router/cover.webp"
coverAlt: "Wi-Fi router with external antennas"
coverCredit: "Photo: Dinkun Chen / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_Wi-Fi_ROUTER_TUF_6500.jpg"
tags: [it-news, linux, networking, linux-kernel]
date: 2026-12-27 07:08
image: /articles/linux-7-5-quic-wifi-8/share.jpg
---

The networking update for Linux 7.5 has been merged with the first building blocks of QUIC inside the kernel, along with more preparation for Wi-Fi 8. Phoronix summarized the changes on December 23. The part that lets ordinary programs open QUIC connections through the kernel is not included yet and is still under review.

QUIC is a transport protocol designed for lower latency than TCP, and it is encrypted by default. HTTP/3, the latest version of the web's main protocol, runs on it.

## Why put QUIC in the kernel

Having QUIC in the kernel lets other parts of the kernel use it directly. Phoronix names the SMB and NFS file sharing protocols as examples, and the merged code is aimed at network storage and file systems.

The other expected benefits are less overhead from switching between programs and the kernel, fewer copies of data in memory, and the option to pass encryption to hardware in the future. These are goals of the project. The reports do not include speed measurements.

There is already interest outside the kernel. Samba, the widely used file sharing software, is working on support for both client and server roles. The cURL project is adding the kernel route for HTTP/3.

## More work on Wi-Fi 8

Several wireless changes prepare for Wi-Fi 8. The code refers to it as UHR, short for Ultra High Reliability. The update includes early work on smoother handover when a device moves between access points.

- Qualcomm's ath12k driver gains initial support for the QCN9575.
- Intel's iwlwifi driver gets more of the UHR groundwork.
- Realtek's rtw89 driver can run an access point in the 6 GHz band.
- Broadcom's BCM4388 chip, used with Apple Silicon, is now supported.

## Faster tunnels and small boards

Traffic inside IP tunnels can now use BIG TCP, a method that handles data in larger packets to raise throughput. Tunnels are common in data centers and cloud networks.

The Raspberry Pi 4 gains support for jumbo frames, meaning Ethernet frames larger than usual. They can help with large file transfers on a local network, provided the other devices on the network support them too. There is also support for Realtek's RTL8251B, a chip for 5 Gbps wired connections.

## What comes next

Phoronix expects the stable release of Linux 7.5 around the end of February. The socket support for QUIC would have to pass review before programs can rely on it, and the reports give no date for that.

## Why it matters for your business

There is nothing to change on your servers today. Web servers that already offer HTTP/3 use QUIC in their own software and do not need this kernel.

The development is worth following if you run Samba or NFS file servers, especially when staff connect from outside the office. Encrypted file sharing over QUIC could become simpler once both the kernel and Samba are ready. Until then, treat it as something for a test machine.

Sources: [Phoronix](https://www.phoronix.com/news/Linux-7.5-Networking), [Phoronix (QUIC)](https://www.phoronix.com/news/Linux-7.5-Networking-QUIC)
