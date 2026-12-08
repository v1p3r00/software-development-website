---
title: "Ubuntu 16.04 LTS security support ends unless you pay"
description: "Extended Security Maintenance ended in April 2026."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, distros, security]
date: 2026-04-28 18:15
---

Ubuntu 16.04 LTS, codenamed Xenial Xerus, no longer receives security updates unless its users pay for an extra add-on. Extended Security Maintenance (ESM) for the release ended in April 2026, ten years after it came out. OMG! Ubuntu reported the change on 28 April 2026.

## What has ended

Ubuntu LTS releases get five years of standard support, and ESM through Ubuntu Pro adds another five. For 16.04 those ten years are now over. According to OMG! Ubuntu, a 16.04 system without extra coverage "is no longer receiving security updates."

## The paid Legacy add-on

Canonical offers a Legacy add-on through Ubuntu Pro for organisations that cannot move yet. It adds five more years of security updates for binary packages in the main and universe repositories, plus critical patches for widely used packages such as MySQL and NGINX. Coverage runs until April 2031, which gives 16.04 a total of 15 years of support.

The add-on costs extra. It is not available to home users on personal devices, and existing Ubuntu Pro subscribers are not automatically entitled to it. Administrators can check their status with `sudo pro status --all` and enable the add-ons on entitled machines with `sudo pro enable esm-infra-legacy esm-apps-legacy`.

## Upgrading takes several steps

The recommended path is to move to a supported LTS release, but there is no direct upgrade from 16.04 to the latest version. Systems have to go through each LTS in turn: 16.04 to 18.04, then 20.04, then 22.04 and then 24.04. Ubuntu 26.04 LTS will be offered as an upgrade from 24.04 in August 2026, after its first point release.

Each step means downloading and installing a full release upgrade, so a jump from 16.04 to 24.04 takes four upgrades. For servers with custom software, a fresh install of a current release and a migration of data and configuration may be simpler.

## How serious is it

For businesses, running an unpatched server operating system is a real risk, since new vulnerabilities in the kernel and core packages will no longer be fixed. For home users, OMG! Ubuntu calls it "more something to keep in mind, than lose sleep over," though anyone still using 16.04 on an internet-facing machine should plan an upgrade.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/04/ubuntu-1604-lts-enters-legacy-support), 28 April 2026
