---
title: "Microsoft releases LiteBox, an open source library OS in Rust"
description: "It is built to protect guest kernels."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-news, security, open-source, rust]
date: 2026-02-05 11:15
---

Microsoft has published LiteBox, an open source library operating system written in Rust and built with security as its main goal. Help Net Security reported the release on 5 February 2026. The code is on GitHub under the MIT licence.

## What LiteBox is

Microsoft describes LiteBox as "a security-focused library OS that can serve as a secure kernel for protecting a guest kernel using virtualization hardware." A library OS packs the operating system services a program needs into a library that runs alongside the program, instead of relying on a full general-purpose kernel. The project README says the aim is to shrink the interface between a program and its host, which reduces the attack surface.

LiteBox was developed together with the Linux Virtualization Based Security (LVBS) project. There it runs security-critical functions in a separate, hardened environment that isolates and protects a normal guest kernel. Microsoft chose Rust for its memory safety, which rules out whole classes of bugs such as buffer overflows that are common in C code.

## North and South

The design has two sides. The "North" interface faces programs and is inspired by the Rust crates nix and rustix, which wrap Unix system calls. The "South" side is a platform interface that connects LiteBox to whatever it runs on. Any North shim can be combined with any South platform.

The repository lists several uses this makes possible:

- running unmodified Linux programs on Windows
- sandboxing Linux applications on Linux
- running programs inside AMD SEV-SNP confidential virtual machines
- running OP-TEE trusted applications on Linux
- running on LVBS

## Early stage

The README says the project is still changing quickly and that APIs and interfaces may change before a stable release. Microsoft advises anyone who needs long-term stability to wait for that release or to be ready to adapt to updates.

Also reported by: [GitHub: microsoft/litebox](https://github.com/microsoft/litebox)

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/02/05/microsoft-litebox-security-focused-open-source-library-os/), 5 February 2026
