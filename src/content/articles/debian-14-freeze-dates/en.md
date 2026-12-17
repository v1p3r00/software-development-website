---
title: "Debian 14 ‘Forky’ will start freezing on 15 March 2027"
description: "Debian's release team set the Forky freeze dates: transition and toolchain on 15 March, soft on 15 April, hard on 15 May. Release is expected in late 2027."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Stickers and pins about Linux and free software on a table"
coverCredit: "Photo: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-news, linux, distributions]
date: 2026-12-17 07:20
image: /articles/debian-14-freeze-dates/share.jpg
---

The Debian release team has published the freeze schedule for Debian 14, codenamed "Forky". The first freeze, covering transitions and the toolchain, begins on 15 March 2027. Emilio Pozuelo Monfort announced the dates on behalf of the release team on the [debian-devel-announce mailing list](https://lists.debian.org/debian-devel-announce/2026/12/msg00005.html), and [Phoronix](https://www.phoronix.com/news/Debian-14-Freeze-Dates) reported on them on Tuesday, 15 December.

## The schedule

A freeze is the stage in Debian's cycle when the testing distribution stops accepting most changes so it can be stabilised for a stable release. The steps get stricter over time:

- **15 March 2027:** transition and toolchain freeze. Large library transitions and changes to the compilers and build tools stop.
- **15 April 2027:** soft freeze. New packages and major changes become much harder to get in.
- **15 May 2027:** hard freeze for key packages and for packages without autopkgtest coverage.
- **Full freeze:** not yet set.

The release team does not give a release date. A release depends on the number of release-critical bugs left when the freeze is in place. Phoronix expects Debian 14.0 to arrive sometime in the second half of 2027.

## Same pattern as trixie

The team says it is reusing the approach from the previous release: "We're going to follow trixie's schedule a bit, and hope that this time we can release sooner." Debian 13 "trixie" followed the same mid-March, mid-April and mid-May freeze steps in 2025 and was released on 9 August 2025. A faster release would mean a shorter period between the hard freeze and the stable release.

Debian typically ships a new stable release about every two years. Forky has been the testing branch since trixie became stable. More information on the release is collected on the [Debian forky release page](https://www.debian.org/releases/forky/).

## What changes for developers and users

For Debian package maintainers, the dates are the practical deadline. Library transitions that are not finished by 15 March will need special approval or will have to wait for the next cycle. New upstream versions that should be in Forky need to land well before the soft freeze in April. Packages that lack automated tests face stricter rules once the hard freeze begins in May, which gives maintainers a reason to add autopkgtest coverage now.

Users of Debian testing will see fewer large updates from the spring of 2027 and more bug fixes.

## Why it matters for your business

- If you run Debian 13 servers, you have time. Debian 13 remains supported, but start planning a Forky test environment for the second half of 2027.
- Software vendors that ship Debian packages should test against Forky before the April soft freeze, so that problems can still be fixed in the distribution.
- The toolchain freeze fixes compiler and build tool versions from March, and the later freezes lock in most other packages, so you can soon predict which versions Debian 14 will carry.

Source: [Phoronix](https://www.phoronix.com/news/Debian-14-Freeze-Dates), [Debian mailing list](https://lists.debian.org/debian-devel-announce/2026/12/msg00005.html), [Debian](https://www.debian.org/releases/forky/)
