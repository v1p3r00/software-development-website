---
title: "systemd 263-rc3 stops local container names from shadowing global DNS names"
description: "The third release candidate of systemd 263 limits machined name resolution to single-label names, so containers cannot hijack names like foo.example.com."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Program code on a computer monitor"
coverCredit: "Photo: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-news, linux, systemd, dns]
date: 2026-12-13 07:11
image: /articles/systemd-263-rc3-dns/share.jpg
---

The systemd project published the third release candidate of systemd 263 on Friday, 11 December. Alongside last-minute bug fixes, systemd 263-rc3 carries one notable behavior change in name resolution: local machines and containers registered with systemd-machined can no longer be resolved under names that contain dots. The goal is to stop locally registered machines from hijacking or shadowing names in the global DNS namespace.

## What changed

systemd-machined keeps track of local virtual machines and containers, for example those started with systemd-nspawn. Their names can be resolved in two ways: through the `nss-mymachines` module for the glibc name service switch, and through a hook in systemd-resolved.

Until now, a machine could be registered under a name such as `foo.example.com` and would then be resolvable under that full name, as Phoronix explains. That local entry would shadow the real DNS name of the same domain. Any client able to register a machine could therefore redirect traffic for a public host name on that system.

With rc3, both `nss-mymachines` and the resolved hook only resolve machine names that consist of a single label, meaning names without dots. According to the commit messages in the pull request, resolved is told to route only single-label names to machined, and machined only announces such names in its list of filter domains. Multi-label names go through regular DNS. The systemd-resolved manual page now explains that single-label names and names under `.local` are resolved in a local scope, while other multi-label names follow DNS trust rules.

The change came from Lennart Poettering in pull request #45266, titled "tighten rules on machined/resolved integration," which was merged on 8 December. It also adds a test that registers one single-label and one dotted machine name and checks that only the first is exposed.

## The rest of systemd 263

Phoronix describes the other changes in rc3 as minor fixes. The stable systemd 263 release is expected soon and will bring many new features. The first release candidate shipped initial Rust code, an experimental pseudo TTY broker and a manifest, while rc2 added a change for Thunderbolt and USB4 peripherals.

## Why it matters for your business

If you run containers or VMs with systemd-nspawn or other tools that register with systemd-machined, check how you name them before systemd 263 reaches your distribution. A machine named `web.internal.example` will no longer resolve through machined after the upgrade. Rename such machines to single-label names such as `web`, or add proper DNS or `/etc/hosts` entries for them. Scripts and service configurations that refer to containers by dotted names should be tested against the release candidate.

On the security side, the change removes a way for a local process with permission to register machines to redirect a public host name on the same system. Administrators of multi-tenant hosts or CI runners that start containers on demand should treat it as a useful hardening step and plan the upgrade once their distribution ships systemd 263.

Source: [Phoronix](https://www.phoronix.com/news/systemd-263-rc3), [GitHub: systemd PR #45266](https://github.com/systemd/systemd/pull/45266)
