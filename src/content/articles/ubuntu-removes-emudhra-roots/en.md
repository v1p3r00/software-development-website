---
title: "Ubuntu removes two root certificates that vouched for eMudhra"
description: "The ca-certificates update ships with fixes for the php2shell flaw."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, security]
date: 2026-10-22 01:45
---

Canonical has released security updates for Ubuntu that fix the php2shell vulnerabilities in PHP and remove two root certificates linked to the compromised certificate authority eMudhra. OMG! Ubuntu reported the fixes on 21 October 2026, and Canonical explained the certificate change in a [blog post](https://ubuntu.com//blog/emudhra-ca-compromise-fixes-available).

## php2shell

php2shell is the name for two vulnerabilities, CVE-2026-109618 and CVE-2026-109619. They could let an attacker on the network run code through any PHP application without logging in. Their CVSS 4.0 score is 9.2 out of 10, which counts as critical. PHP runs a large share of the web, around 70% of websites by W3Techs' count, and Cloudflare said it had seen attacks aimed at the bugs. Several sites, including the SuperTuxKart project, took servers offline as a precaution.

Ubuntu desktop systems are not directly affected, because PHP is not installed by default. All Ubuntu versions that ship PHP 5 or newer are affected. Fixes are available for every supported release from Ubuntu 14.04 LTS to 26.04 LTS and for Ubuntu 26.10. On 14.04, 16.04 and 18.04 LTS the fix requires Ubuntu Pro.

## The eMudhra certificates

eMudhra is an Indian certificate authority, a company that issues the certificates websites use to prove their identity. OMG! Ubuntu describes a key compromise at the company. A stolen key "would allow attackers to create fake security certificates for websites and impersonate legitimate servers." Google, Apple and Mozilla blocked the affected certificates on 17 October.

Ubuntu's `ca-certificates` package, the system-wide list of trusted roots, now drops two root certificates that vouched for eMudhra. That matters for tools such as `curl` and `wget`, which rely on the system list instead of carrying their own. Browsers like Firefox and Chrome maintain separate trust stores and received their own fixes.

## How to update

- on the desktop, open Software Updater and install the available updates
- on servers, run `sudo apt update && sudo apt upgrade`
- restart any application or service that uses PHP if a full reboot is not possible

Systems without PHP will not receive the PHP update, but `ca-certificates` is installed on every Ubuntu system and gets the certificate fix.

## Why it matters

Both problems hit core infrastructure. A remote code flaw in PHP puts many web servers at risk, and a compromised certificate authority undermines the trust behind encrypted connections. For administrators, the safest response is to install both updates quickly and check that PHP services were restarted.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/ubuntu-php2shell-emudhra-security-fixes), 22 October 2026
