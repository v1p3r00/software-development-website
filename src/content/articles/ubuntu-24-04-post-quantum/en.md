---
title: "Canonical opens post-quantum cryptography preview PPA for Ubuntu 24.04 LTS"
description: "A new testing PPA brings OpenSSL 3.5 with ML-KEM, ML-DSA and SLH-DSA to Ubuntu 24.04 LTS. OpenSSH 10 and GnuTLS are planned within six months."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, ubuntu, cryptography]
date: 2026-12-13 07:28
image: /articles/ubuntu-24-04-post-quantum/share.jpg
---

Canonical has started bringing post-quantum cryptography (PQC) to Ubuntu 24.04 LTS "Noble Numbat". An early preview is now available through a personal package archive (PPA) for testing, the company announced on the Ubuntu Discourse forum, as Phoronix reported on Saturday. The first package is a build of OpenSSL 3.5 with the post-quantum algorithms standardised by NIST.

Ubuntu 26.04 LTS already ships with post-quantum support. The new effort targets the large installed base still on the previous long-term support release, which many servers and enterprise systems will keep running for years.

## What is in the PPA

The archive is called `ppa:canonical-foundations/noble-pq` and is maintained by the Canonical Foundations Team. For now it contains OpenSSL 3.5 together with a few compatibility package updates.

OpenSSL 3.5 adds the NIST post-quantum algorithms ML-KEM for key exchange, and ML-DSA and SLH-DSA for digital signatures. For TLS 1.3 connections it enables and prefers the hybrid key exchange group X25519MLKEM768 by default, alongside the classical X25519. Hybrid groups combine a traditional algorithm with a post-quantum one, so a connection stays protected even if one of the two is later broken. SecP256r1MLKEM768 and SecP384r1MLKEM1024 are supported as well.

Installation uses the standard three steps: add the PPA with `add-apt-repository`, then run `apt update` and `apt upgrade`. Canonical calls the release an "early, open testing preview" and asks users to "test on non-production systems first", reporting breakage through the Discourse thread or Launchpad.

## The roadmap

Canonical plans to add OpenSSH 10 and GnuTLS with leancrypto support to the PPA over the next six months. Upgrades to other cryptographic libraries such as Nettle and libsodium are under consideration, but their scope has not been decided.

The long-term goal is general availability on Noble, first through the noble-backports pocket and later in the main archive through a stable release update (SRU). A similar testing PPA is planned for Ubuntu 22.04 LTS "Jammy Jellyfish".

## Why now

Canonical points to government recommendations to move to post-quantum cryptography as soon as possible, including a recent NSA advisory calling for an immediate transition. The main concern is "harvest now, decrypt later": attackers can record encrypted traffic today and store it until a sufficiently powerful quantum computer can break classical key exchange. Data that must stay confidential for many years is already exposed to that risk.

Moving key exchange to hybrid post-quantum algorithms addresses that threat without waiting for every certificate and signature system to change.

## Why it matters for your business

Organisations running Ubuntu 24.04 LTS servers can now start testing post-quantum TLS without upgrading the whole operating system. The sensible first step is a staging environment: install the PPA, check that internal services, load balancers, monitoring agents and older clients still negotiate TLS correctly, and watch for larger handshake sizes that can upset middleboxes. Inventory which systems carry long-lived confidential data, since those benefit most from early migration. Keep production on the standard archive until Canonical moves the packages to backports or an SRU, and plan for OpenSSH 10 arriving in the same PPA during the coming months.

Source: [Phoronix](https://www.phoronix.com/news/Ubuntu-24.04-LTS-PQC-Preview), [Ubuntu Discourse](https://discourse.ubuntu.com/t/early-preview-post-quantum-cryptography-ppa-for-ubuntu-24-04-lts-noble/93084)
