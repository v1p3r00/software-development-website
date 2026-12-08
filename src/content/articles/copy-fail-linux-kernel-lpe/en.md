---
title: "Nine-year-old Linux kernel bug allows reliable root access"
description: "Theori's Copy Fail, CVE-2026-31431, affects most major distributions and has a public exploit."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Set of rake lock picks"
coverCredit: "Photo: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-news, security, linux, kernel, vulnerabilities]
date: 2026-04-30 14:45
---

A Linux kernel vulnerability named Copy Fail, tracked as CVE-2026-31431, lets a local user without privileges write to the cached contents of any file they can read, including read only system programs. That can be used to gain root privileges. The flaw was disclosed on the oss-security mailing list on 29 April 2026, and Help Net Security reported on it on 30 April 2026. A public proof of concept exploit is available.

## Where the bug is

The flaw sits in the kernel's crypto API, specifically in the AF_ALG interface that lets user programs use kernel cryptography through sockets. The affected code is `algif_aead.c` and the `authencesn` AEAD path. The bug was introduced in kernel 4.14 by commit 72548b093ee3, which means kernels from roughly the last eight years are affected unless they have been patched.

## How it works

According to the oss-security post, the bug gives an attacker a write primitive on the page cache, the memory where the kernel keeps copies of recently read files. Each request overwrites 4 bytes chosen by the attacker at a chosen offset in a file that has been spliced into the operation. Repeated requests can patch several places. A valid authentication tag is not needed, because the write happens before the tag check fails.

By changing the cached copy of a setuid program or another read only executable, an attacker can make the system run modified code with higher privileges. The change lives only in memory and disappears when the page is evicted from the cache, but that is long enough to gain root.

## Who found it

The oss-security post links to a technical write-up from Xint and a proof of concept repository from Theori, the security company behind it.

## Fixes and mitigation

The fix reverts the in place AEAD operation and keeps only the copying of associated data. It is included in kernels 6.18.22, 6.19.12 and 7.0, and users should install their distribution's kernel updates as they become available. Administrators who cannot update right away can block the vulnerable module. The suggested mitigation is to add the line `install algif_aead /bin/false` to a file such as `/etc/modprobe.d/disable-algif.conf` and then unload the module with `rmmod algif_aead`.

## Why it matters

Local privilege escalation bugs are especially dangerous on shared systems: cloud servers, CI runners, hosting and container platforms, where many users or workloads share one kernel. With a public exploit and a bug that dates back to 2017, administrators should treat Copy Fail as an urgent patch.

Also reported by: [oss-security](https://openwall.com/lists/oss-security/2026/04/29/23)

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/04/30/copyfail-linux-lpe-vulnerability-cve-2026-31431/), 30 April 2026
