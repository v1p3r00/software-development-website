---
title: "OpenSSH 10.7 switches new keys to P-384 and fixes dozens of security issues"
description: "The December 28 release prefers post-quantum signatures, tightens many rules and warns that compression will be removed. Test it before a wide rollout."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, open-source, security, linux]
date: 2026-12-29 07:40
image: /articles/openssh-10-7-released/share.jpg
---

The OpenSSH project released version 10.7 on December 28, 2026. According to the release notes it contains more changes than all the versions of 2025 together, including dozens of security fixes and dozens of changes that may break existing setups.

OpenSSH is the program most administrators use to log in to remote servers and copy files between them. It is part of nearly every Linux system and also runs on macOS and Windows.

## Why so many fixes at once

The developers say they received "a large number of security bug reports, many of which are findings from AI models". They welcome such reports when a person has checked them and added a test or a fix. Because different people find the same bugs independently, the team will "for now, be making more frequent releases."

Anthropic, the maker of the AI model Claude, is credited with many of the reports. Other reporters include Christopher Liebchen, Mohammed Alquraini of HUMAIN and Graziano Stefani of Nokia.

## The most serious fixes

- **A hostile server could attack the client.** This was a memory error that could be used remotely, but only when connection sharing ran in the `-O proxy` mode, which is not the default.
- **Kerberos ticket substitution.** An attacker placed between the server and the Kerberos login service could swap a ticket. Valid login details were also needed.
- **Key checks through DNS.** Under some settings a malicious DNS resolver could have made a false server look trustworthy.
- **Revoked keys.** Several gaps were closed where the client did not fully respect keys marked as revoked.

## Preparing for quantum computers

The project wants to "facilitate the move to post-quantum cryptography as quickly as possible." Version 10.7 adds a combined signature, ML-DSA-87 with ECDSA P-384, and prefers such hybrid signatures by default.

The everyday change is in `ssh-keygen`. If you do not choose a type, it now creates an ECDSA key on the P-384 curve, where it used to create an ed25519 key. The key type you get by default is changing, so check that older devices and services accept it.

## What may break

- Command-line host names and user names can no longer contain wildcard or shell special characters. They are still allowed in configuration files.
- The tokens `%C` and `%j` are calculated differently, so sockets left by an older version will not match.
- If a `KnownHostsCommand` fails, the connection now stops.
- The `RequiredRSASize` limit also applies to the keys of certificate authorities.
- `scp` goes no deeper than 64 levels of folders.

## What will disappear later

Support for compression will be removed in steps, because the developers consider its cryptographic problems impossible to fix. The first step will be to switch it off by default on the server. Older key exchange methods will also be disabled more strictly.

## Why it matters for your business

Do not install this version on every server at the same time. Try it first on a test machine, and keep a second open session or console access while you do, so that you cannot lock yourself out. Check backup scripts, automatic deployments and devices such as routers, because these are the connections nobody watches.

Most companies will get the fixes through their Linux distribution, often under an older version number. Read its security notices to see which corrections are included.

Source: [OpenSSH release notes](https://www.openssh.org/releasenotes.html)
