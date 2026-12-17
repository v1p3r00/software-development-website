---
title: "FreeBSD 15.2 arrives with post-quantum SSH host keys"
description: "FreeBSD 15.2 creates hybrid ML-DSA-44/Ed25519 SSH host keys, hardens the kernel and adds 800 Gb/s Ethernet support. It is supported until September 2027."
cover: "/images/library/lib-hw-server/cover.webp"
coverAlt: "Blade servers in a rack"
coverCredit: "Photo: devopstom / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Viglen_blade_servers.jpg"
tags: [it-news, open-source, freebsd]
date: 2026-12-17 07:23
image: /articles/freebsd-15-2-released/share.jpg
---

The FreeBSD project has released FreeBSD 15.2, the third release from the stable/15 branch. The [official announcement](https://www.freebsd.org/releases/15.2R/announce/) is dated Tuesday, 15 December. The release arrives about a week later than planned: the final build was pushed back after a late batch of security fixes, many of which were found with the help of AI tools, [Phoronix](https://www.phoronix.com/news/FreeBSD-15.2-RELEASE) notes.

## Post-quantum crypto and security

The headline change is in SSH. FreeBSD 15.2 ships OpenSSH 10.6p2 and now automatically creates hybrid ML-DSA-44/Ed25519 host keys. ML-DSA is a signature scheme designed to resist attacks from future quantum computers, while Ed25519 is the widely used classical algorithm. Combining both means a connection stays protected as long as either one holds.

The kernel also gets hardening work: stack protection, guard pages for exec buffers and path-based rules for the mac_do(4) security module. The release includes a number of security fixes that landed during the release cycle.

## Hardware, cloud and tools

On the networking side, FreeBSD 15.2 adds new drivers for 2.5 to 10 Gbit network cards, SR-IOV support on Intel and Broadcom hardware, 800 Gb/s Ethernet and ConnectX-9 support in the mlx5 driver, and kTLS offload for Broadcom bnxt adapters. Laptop users get Wi-Fi suspend and resume fixes and a new backlight_enable option in rc.conf that keeps the screen brightness across reboots.

The packaged base system, where the operating system itself is installed and updated as packages, is now the recommended install method. Base packages can also be cross-built on Linux and macOS hosts, which is still experimental. Clang now uses the LLVM linker ld.lld by default.

For the cloud, FreeBSD now offers ready-to-use desktop images on Amazon EC2 that boot to a KDE desktop with XRDP remote access enabled.

Updated components include LLVM 21, OpenSSL 3.5.9, OpenZFS 2.4.4 and XZ 5.8.4. Supported architectures are amd64, aarch64, armv7, powerpc64, powerpc64le and riscv64.

## Support timeline

FreeBSD 15.2 is supported until 30 September 2027. The previous point release, 15.1, reaches end of life on 31 March 2027, and the whole 15 series is supported until 31 December 2029. The next major version, FreeBSD 16.0, is expected in December 2027, according to Phoronix.

## Why it matters for your business

- If you run FreeBSD 15.1 servers, plan the upgrade before March 2027, when security updates for 15.1 stop.
- FreeBSD now creates hybrid post-quantum host keys automatically. Check that your SSH clients and automation handle the new key type, and update known_hosts entries where needed.
- Teams that build FreeBSD images in CI can now experiment with building base packages on Linux runners.
- The 800 Gb/s and SR-IOV work matters for appliance and network vendors that build on FreeBSD.

Source: [FreeBSD Project](https://www.freebsd.org/releases/15.2R/announce/), [Phoronix](https://www.phoronix.com/news/FreeBSD-15.2-RELEASE)
