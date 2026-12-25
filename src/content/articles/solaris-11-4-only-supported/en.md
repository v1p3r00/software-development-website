---
title: "Solaris 11.4 is the only version Oracle will keep updating from January"
description: "Extended Support for Solaris 10 and 11.3 ends in January 2027. Their users get no new fixes, while version 11.4 is supported until 2037."
cover: "/images/library/lib-retro-computer/cover.webp"
coverAlt: "Collection of 8-bit home computers from the 1980s"
coverCredit: "Photo: Simon Inns / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Acorn_8-bit_microcomputers.jpg"
tags: [it-news, software, unix]
date: 2026-12-25 07:32
image: /articles/solaris-11-4-only-supported/share.jpg
---

From January 2027, Solaris 11.4 will be the only version of Oracle's Unix system that still receives updates. Extended Support for Solaris 10 and Solaris 11.3 ends that month, The Register reported on 24 December. Companies still running them keep access to existing fixes but will not get new ones.

## What changes in January

Extended Support covers round-the-clock help and software updates. It was first due to end in 2025, and Oracle announced the extension to January 2027 in October 2023. The same date applies to Extended Support for Solaris Cluster 3.3.x and to Premier Support for Solaris 10 Containers.

After that the older versions move to Sustaining Support. Customers can still download what has already been released, but Oracle does not produce new software for them. In its 2023 post, Oracle also said it may offer a paid programme called Market Driven Support after the deadline. Whether it will do so, and at what price, is not stated in the sources.

## A decade more for 11.4

Solaris 11.4 has a much longer horizon. In 2024 Oracle extended its support to 2037, so those who upgrade gain roughly ten years.

The pace of updates has slowed, however. The regular update packages, known as Support Repository Updates, used to come monthly and now appear twice a quarter. The Register expects the hundredth of them for 11.4 in the second half of 2027.

## From Sun to a single version

Oracle got Solaris through its purchase of Sun Microsystems, a 7.4 billion dollar deal announced in 2009. In 2017 it made deep cuts to the Solaris team and decided that 11.4 would be the last major release. Since then, changes have arrived as continuous updates.

## Older applications can often move

Oracle points to its binary compatibility guarantee. Applications that use the documented Solaris interfaces should run on newer versions and servers. The company's example is a Solaris 8 program running on Solaris 11.4 on a SPARC T8 server. Solaris 11 can also host a Solaris 10 environment inside an isolated zone, which helps when an application cannot be moved directly.

Gartner analyst Alessandro Galimberti warns in The Register against moving to the cloud by default or relying on a single software provider. According to Galimberti, migration incentives can hide recurring costs.

## Why it matters for your business

If a Solaris 10 or 11.3 server still runs in your company, for example under an old database or production system, new security holes will no longer be patched after January. Start with three steps:

1. List every Solaris machine, its version and the applications on it.
2. Test those applications on Solaris 11.4, or in a Solaris 10 zone on it.
3. Until the move is done, separate the old servers from the internet and from the office network, and check that the backups can be restored.

If you plan to leave Solaris altogether, compare the full running costs over several years, not only the price of the migration.

Sources: [The Register](https://www.theregister.com/os-platforms/2026/12/24/solaris-gets-closer-to-a-final-sunset-as-oracle-ends-support-for-all-but-one-version/5316873), [Oracle](https://blogs.oracle.com/solaris/post/new-end-date-of-extended-support-for-oracle-solaris-10-and-113)
