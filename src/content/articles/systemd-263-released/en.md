---
title: "systemd 263 is out with its first Rust code, a container console broker and faster journals"
description: "The stable systemd 263 release allows new leaf programs in Rust, adds systemd-ptybrokerd and systemd-manifest, and reads large journals about 1.7 times faster."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux, open-source, systemd]
date: 2026-12-19 07:34
image: /articles/systemd-263-released/share.jpg
---

The systemd project released version 263 of its Linux init and service manager as stable on 17 December 2026. It is the first systemd release that allows programs written in Rust, although the core library remains in C, Phoronix reported. The release arrives in time for the Linux distributions planned for 2027.

## Rust enters, carefully

Support for Rust programs was merged in the first release candidate, 263-rc1, on 27 November. According to Phoronix, Rust code now exists in systemd's leaf components but not in the core library. The stated aim is to use Rust for new development, not to rewrite existing C code for its own sake.

PBX Science reports that the first Rust component is systemd-keyring-setup, an experimental service that enrolls X.509 certificates into kernel keyrings early in boot. Rust support is optional at build time and is switched on with the Meson option -Drust=true. Distributions that do not want a Rust toolchain in their build can therefore leave it off for now.

## New tools

The release brings several new components:

- systemd-ptybrokerd (experimental) keeps pseudo terminals open independently of the client. An administrator can disconnect from a container console and reconnect later without stopping the container.
- systemd-manifest generates and verifies file manifests for directory trees. Its default format is the UAPI.16 File Manifest specification.
- systemd-keyring-setup.service enrolls X.509 certificates into the kernel's dm-verity, fs-verity and BPF keyrings early in boot, then seals the keyrings.

## Performance and security changes

Reading and verifying large journals is faster, with default journalctl output about 1.7 times quicker, according to Phoronix. systemd-networkd and networkctl are merged into one multi-call binary to reduce install size.

On the security side, systemd-resolved can now verify ML-DSA-44 signatures in DNSSEC, a post-quantum signature scheme. A new SecureBits= setting in system.conf and user.conf sets secure bits on the service manager, and a new IOuringFilter= unit setting lets administrators allow or deny specific io_uring operations. systemd-report gains metric providers for hardware temperatures, free space on writable file systems, SMART data and NVMe health.

Thunderbolt and USB4 peripherals are now authorised automatically when IOMMU DMA protection is active, which helps with early boot prompts such as disk encryption passwords. Late in the cycle the developers also tightened DNS rules so that machines cannot hijack or shadow names in the global DNS namespace. PBX Science adds that systemd-machined no longer resolves machine names containing a dot.

## Breaking changes

Administrators should read the release notes before upgrading. Two examples reported by PBX Science: /run/ is now treated as read-only for services that use ProtectSystem=strict, and AF_VSOCK sockets are isolated per network namespace through a new default sysctl on kernels 7.0 and newer. Services that relied on the old behaviour may need adjustment.

## What comes next

Each Linux distribution decides when to move to systemd 263, and Phoronix describes the release as groundwork for the distributions of 2027. The project's direction is now set: new components may be written in Rust, while the C core stays as it is.

## Why it matters for your business

For teams that run Linux servers, the release mainly matters through the next distribution upgrades. The stricter sandboxing defaults can break custom services, so test unit files that use ProtectSystem=strict or vsock before rolling out. The io_uring filter and keyring sealing give security teams new hardening options, and the journal speed-up helps on machines with large log volumes.

Source: [Phoronix](https://www.phoronix.com/news/systemd-263), [PBX Science](https://pbxscience.com/systemd-v263-rc3-brings-first-rust-code-and-stricter-defaults-ahead-of-the-december-17-stable-release/)
