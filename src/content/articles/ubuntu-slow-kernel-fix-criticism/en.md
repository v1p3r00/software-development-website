---
title: "Ubuntu users criticise Canonical over a slow kernel security fix"
description: "As of 3 November, patched kernels for CVE-2026-98432 were still in testing for the LTS releases."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, security, kernel]
date: 2026-11-05 02:15
---

Canonical has come under fire from Ubuntu users for the time it is taking to ship a fix for a serious Linux kernel flaw. As of 3 November 2026, patched kernels for Ubuntu 22.04, 24.04 and 26.04 LTS were still in testing, weeks after Debian had released its fix. Joey Sneddon reported on the criticism for OMG! Ubuntu on 4 November.

## The flaw

The bug, tracked as CVE-2026-98432, is a use-after-free in the kernel code that handles incoming TCP connections over IPv4 during the handshake. It is believed to date back to 2016. According to Red Hat's security bulletin RHSB-2026-016, an attacker who sends specially crafted data could crash a machine, use the flaw for denial of service, or run code as root.

The kernel's CVE team rates it 9.8 on the CVSS 3.1 scale. Oracle and SUSE give it 8.1, because they consider it harder to exploit in practice. OMG! Ubuntu notes that Anthropic research describes an unreleased Claude model producing a working exploit that uses Multipath TCP (MPTCP) to give a remote attacker root access. The fix itself is reported to be a two-line change.

## The criticism

Debian shipped a patched kernel weeks before Ubuntu. When Canonical posted on X that the fixed kernels were in testing, Anthony Ronning replied: "Zero explanation for why ubuntu has been asleep at the wheel for weeks." Another X user, ackshaey, used the same phrase.

A blog post titled "WTF Ubuntu" on chalmovsky.com went viral. Its author announced a move of their servers away from Ubuntu, saying they had "completely lost trust" in it as a secure and reliable platform.

## Canonical's answer

Canonical says it tests kernels on thousands of certified servers and devices before release. Administrators who want the fix sooner can enable the `-proposed` pocket and install the kernel from there. Canonical rejected disabling MPTCP as a workaround, calling security updates "the only appropriate mitigation" because the bug is not limited to that feature. It did not give a release date.

OMG! Ubuntu links the delay to Canonical's new kernel security cadence, introduced in September to deliver security fixes faster. Under it, kernels go through a fixed testing period before they reach the stable updates pocket.

## What it means

The case shows the trade-off at the heart of a long-term support distribution: broad hardware testing reduces the risk of a broken update, but it also means a known, public flaw stays open for longer. For servers exposed to the internet, the practical advice is to check the status of the patched kernel and to consider the `-proposed` pocket, rather than wait for the normal update.

Also reported by [Red Hat](https://access.redhat.com/security/vulnerabilities/RHSB-2026-016).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/ubuntu-fix-tcp-bug-criticism), 5 November 2026
