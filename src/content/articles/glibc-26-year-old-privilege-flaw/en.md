---
title: "26-year-old glibc flaw lets local users abuse setuid programs, Ubuntu and Debian ship fixes"
description: "CVE-2026-136270 in the GNU C Library affects versions 2.2 to 2.44 and can lead to local privilege escalation. Ubuntu and Debian have patched packages."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, security, linux]
date: 2026-12-10 07:39
---

A vulnerability in the GNU C Library (glibc), the core C library used by most Linux distributions, can let a local user escalate privileges through setuid programs. The flaw, tracked as CVE-2026-136270 and rated 7.8 on the CVSS scale, was disclosed on 8 December 2026. It affects glibc 2.2 through 2.44, which means the bug goes back to a release dated 10 November 2000. Ubuntu and Debian published fixed packages the same week.

The issue was found by Ozgun Kultekin of Wakefield, a company that finds and patches software vulnerabilities, according to The Hacker News. It is the most severe of four glibc flaws disclosed in the same set of advisories.

## How the bug works

When a program runs in secure-execution mode, known as AT_SECURE, glibc is supposed to remove environment variables that an unprivileged user could use to influence a privileged process. Setuid binaries, which run with the rights of their owner (often root) rather than the user who starts them, are the main example.

In affected versions, glibc does not strip the `OUTPUT_CHARSET` variable from that environment. The variable controls the character encoding used for translated program messages. A value set by an ordinary user therefore survives into the privileged program.

Security firm Corgea tested what this allows. Converting two katakana characters to the ISO-2022-JP encoding produced bytes that read as `%s%s`. When a test snippet passed that output to `printf`, the function consumed two injected arguments. That is the basis of a format string attack, a long-known class of bug that can lead to memory reads or writes.

## Limits on exploitation

The attack has several preconditions. The attacker must already have access to the machine, must be able to control a program's environment, and must be able to run standard setuid programs. A translated message also has to reach `printf` as a format string, and the chosen `OUTPUT_CHARSET` must not be ASCII-compatible.

Corgea's tests stopped short of a working attack. "We found no public exploit," the firm said. At the time of publication there were no public reports of exploitation in the wild, and the flaw was not listed in the CISA Known Exploited Vulnerabilities catalog. Distributions built on musl instead of glibc, such as Alpine Linux, are not affected unless they install the vulnerable glibc.

The case resembles Looney Tunables (CVE-2023-4911), disclosed in October 2023, which also allowed local privilege escalation through an environment variable, `GLIBC_TUNABLES`.

## Which systems have fixes

Ubuntu released USN-9730-1 on the day of disclosure. Fixed versions are libc6 2.44-1ubuntu2.2 on Ubuntu 26.10, 2.43-2ubuntu2.8 on 26.04 LTS, 2.39-0ubuntu8.13 on 24.04 LTS and 2.35-0ubuntu3.19 on 22.04 LTS. Ubuntu 20.04 and 18.04 LTS were marked as needing evaluation.

Debian shipped fixes through DSA-6693-1 and DLA-4975-1. Debian 13 (trixie) gets glibc 2.41-12+deb13u6 and Debian 12 (bookworm) gets 2.36-9+deb12u15. Debian testing (forky) was still listed as vulnerable at publication, though a fixed source package had been accepted into unstable.

Upstream, the fix is committed for glibc 2.45. Distributions carry it as a backport, so a version number below 2.45 does not by itself mean a system is vulnerable.

The same advisory set includes three other glibc issues that this week's Ubuntu and Debian updates do not fix. CVE-2026-146837 (CVSS 7.0) lets an attacker use the `LANG` variable and `catopen()` to load a message catalog from an arbitrary path, though it does not work against setuid or setgid programs. CVE-2026-146838 (CVSS 7.4) is a buffer overflow in wide-character conversion that applies only to the CP1255 encoding. CVE-2026-145112 (CVSS 3.7) is a double free in regular-expression code that is triggered only when a memory allocation fails.

## Why it matters for your business

The risk is highest on machines where many people or untrusted code can get a shell: shared servers, build machines and CI runners. Corgea recommends rebooting after installing the update, because running processes keep the old library loaded until they restart. Where updating is not yet possible, the firm suggests running untrusted CI jobs in containers or virtual machines that contain no setuid binaries.

For most teams the practical steps are to apply the distribution update, check that the patched libc6 or glibc package is installed, and schedule restarts. Systems on Ubuntu 20.04 or 18.04, or on Debian testing, need to be watched until their status is confirmed.

Source: [The Hacker News](https://thehackernews.com/2026/12/26-year-old-glibc-flaw-could-let-local.html)
