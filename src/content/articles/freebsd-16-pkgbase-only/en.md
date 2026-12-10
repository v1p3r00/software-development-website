---
title: "FreeBSD 16.0 will install the base system only as packages, ending distribution sets"
description: "The FreeBSD Foundation confirms that pkgbase becomes the sole supported way to deploy the base system from 16.0. FreeBSD 15 is the last version without it."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Cables at the back of a server"
coverCredit: "Photo: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-news, open-source, freebsd]
date: 2026-12-10 07:15
---

FreeBSD will drop its traditional distribution sets and ship the base operating system only as packages starting with FreeBSD 16.0. The FreeBSD Foundation announced the decision in a blog post on 7 December, and Phoronix reported it the following day. The change, known as pkgbase, has been available as a technology preview since FreeBSD 15.0. FreeBSD 16.0 is expected in December 2027, according to Phoronix.

## What pkgbase replaces

A FreeBSD install has long been built from distribution sets, large archives such as base, kernel and lib32 that are unpacked onto the disk. Third party software, by contrast, comes as packages managed with the pkg tool from the Ports Collection. pkgbase applies the same model to the operating system itself. In the Foundation's words, "a packaged base system means that the base system is provided as a group of packages".

The Foundation's post says the move is led by the Release Engineering Team with support from the Core, Source Manager and Security Teams. Its main argument is flexibility: "Installing FreeBSD with distribution sets is inflexible as the users must take all possible components". With packages, users can leave out parts they do not need. 32-bit compatibility support, for example, becomes optional. The Foundation adds that pre-curated package sets for common uses can reduce the footprint of the base system and make installs such as OCI containers more practical.

Updates also change. Minor and security updates have so far been delivered by freebsd-update as binary diffs, which the Release Engineering and Security Teams had to produce separately. Under pkgbase, whole packages are replaced instead, which the Foundation describes as significantly faster. Downstream projects and vendors that build products on FreeBSD can also produce their own customised base packages.

## What changes for users and when

In FreeBSD 15.0 the installer offers distribution sets alongside the package option. In 16.0 it will offer only package-based installation. FreeBSD 15 is described as "the last supported non-packaged base version", and its support ends in December 2029. Anyone who wants to run 16.0 or later must use the packaged base system.

Existing systems will need a one-time migration with a tool called pkgbasify, which the project is still improving. The freebsd-update command will probably stay, but from 16.0 it is expected to drive pkg behind the scenes. That work is not finished, and the Foundation warns that users may notice differences. Building from source, including make installworld, remains supported, and pkgbase is optional for people who build their own systems.

Some gaps are acknowledged openly. The pkg workflow does not yet handle merge conflicts in configuration files, and safeguards are still being added so that unusual update routines, such as deleting all ports before an upgrade, cannot remove parts of the base system by accident. Other open work includes a freebsd-update style tool built on pkg and better support for custom kernels. Much of this is funded by an investment from the Sovereign Tech Agency and carried out by the Foundation.

## Why it matters for your business

Companies that run FreeBSD on servers, firewalls or appliances have roughly a year before 16.0 and three years before FreeBSD 15 support ends. That is enough time to test pkgbase on 15.x, which already supports it, and to adjust provisioning scripts, golden images and patch routines. Teams with custom update procedures should check how pkg treats base packages, and anyone who relies on local changes to configuration files should follow progress on merge handling. Vendors that ship FreeBSD-based products gain a cleaner way to deliver trimmed, customised systems, but will need to rebuild their release tooling around packages. Feedback goes to the project's pkgbase mailing list.

Source: [Phoronix](https://www.phoronix.com/news/FreeBSD-16-pkgbase), [FreeBSD Foundation](https://freebsdfoundation.org/blog/pkgbase-a-new-way-to-install-update-and-manage-freebsd/)
