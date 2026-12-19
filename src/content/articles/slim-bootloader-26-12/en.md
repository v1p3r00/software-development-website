---
title: "Intel's Slim Bootloader 26.12 adds Panther Lake and Wildcat Lake as the project moves to twice-yearly releases"
description: "Slim Bootloader 26.12 brings Panther Lake and Wildcat Lake board support, Clang builds and security hardening, a day after the first tagged release, 26.06."
cover: "/images/library/lib-hw-motherboard/cover.webp"
coverAlt: "Close-up of a computer motherboard"
coverCredit: "Photo: Lenharth Systems / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Computer_Motherboard_Closeup.jpg"
tags: [it-news, open-source, intel, firmware]
date: 2026-12-19 07:00
image: /articles/slim-bootloader-26-12/share.jpg
---

Intel has released Slim Bootloader 26.12, a new version of its open-source boot firmware that adds support for Panther Lake and Wildcat Lake, the processors sold as Core Ultra Series 3. The release was tagged on GitHub on December 18, 2026, only hours after version 26.06 appeared on December 17. The two releases mark a change in how the project ships: Slim Bootloader is moving to a semi-annual schedule, with versions planned for June and December. Phoronix reported on both releases.

## What Slim Bootloader is

Intel started Slim Bootloader in 2018 as a lightweight, security-focused firmware for booting systems quickly. It is developed mainly for vendors of industrial and embedded hardware, and has traditionally been used on small form factor PCs and embedded boards rather than consumer laptops and desktops.

Until now the project did not publish numbered releases. Developers worked from the main codebase and feature branches. Intel now plans tagged releases twice a year to give a predictable rhythm for platform enablement and other updates. Version 26.06 was meant for June 2026 but slipped to December, which is why two releases arrived within a day. Phoronix describes the project as "getting its new release infrastructure established."

## Version 26.06

The first tagged release adds support for Xeon Granite Rapids D processors, Bartlett Lake S with 12 performance cores, and the AAEON TWL motherboard. It also updates the ACPI library, improves firmware updates, refreshes payloads and introduces SBL GUI Builder, a graphical tool for putting together Slim Bootloader builds.

## Version 26.12

The headline in 26.12 is new board packages for Panther Lake and Wildcat Lake, for 64-bit x86 only. According to Phoronix, enabling the new chips took FSP changes, ACPI updates and other work. The release notes list a native setup menu for these platforms, off by default and enabled with a build option.

Other changes include:

- LLVM and Clang toolchain support for building the firmware, and AddressSanitizer build support for finding memory bugs.
- Full boot performance data reported in the FPDT table.
- PCI support for systems with multiple host bridges, and a second serial debug port.
- Improved FIT payload handling, including 32-bit payloads, and EDK II packages synced to edk2-stable202608.
- A tool that can change signing keys without rebuilding the firmware, and new FwUpdate and CfgData tabs in the GUI builder.

Security work takes up much of the changelog. Measured boot now records SMBIOS tables into PCR1, and the loader halts if a measured boot step fails. Resiliency features were restructured, with recovery for corrupted CSME firmware and IOE firmware. There is hardening for SMM and S3 resume, secure boot and crypto code, and input-validation fixes in loaders, file systems, storage and ACPI handling.

Some defaults change too. On Alder Lake and Raptor Lake boards, USB is no longer the first boot option. Forced BIOS updates are off by default, writes beyond Stage 2 across the full flash region are blocked, and UDK debugger support has been removed.

## What comes next

If the new schedule holds, the next release should arrive in June 2027. Builds are available from the project's GitHub releases page.

## Why it matters for your business

For makers of industrial PCs, edge devices and embedded systems built on Intel chips, numbered releases make Slim Bootloader easier to adopt. Teams can qualify a specific version, track what changed and plan updates around a known calendar instead of following a moving branch. The security changes in 26.12, especially stricter measured boot and flash write protection, are worth reviewing before the next product firmware cycle, because some of them change default behaviour.

Source: [Phoronix](https://www.phoronix.com/news/Slim-Bootloader-26.12), [Phoronix](https://www.phoronix.com/news/Slim-Bootloader-26.06), [Slim Bootloader on GitHub](https://github.com/slimbootloader/slimbootloader/releases/tag/SBL_26.12)
