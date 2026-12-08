---
title: "WordPress 7.1.2 fixes a critical unauthenticated path traversal bug"
description: "CVE-2026-87902 affects every release from 4.7.0 to 7.1.1."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-news, security, vulnerabilities, web]
date: 2026-09-23 12:15
---

WordPress 7.1.2 fixes a critical vulnerability that lets unauthenticated attackers load PHP files from outside the active theme and, on some server and theme setups, run code. The flaw, CVE-2026-87902, affects every release from 4.7.0 to 7.1.1. Help Net Security reported the release on 23 September 2026.

## The vulnerability

The bug is a path traversal issue in the `get_page_template()` function. An attacker can make WordPress include a file of the attacker's choice from outside the theme folders, and PHP then executes it. No account and no user action are needed. The flaw has a CVSS 4.0 score of 9.2, based on network access, low complexity, no privileges and no user interaction.

Whether code execution is possible depends on what PHP files exist on the server. Attackers can combine the bug with files that are already present, which turns a file inclusion into a way to run commands.

## Exploitation has started

In an update on 24 September, WordPress security company Patchstack reported that researchers and attackers were already probing sites. "Attackers are now including pearcmd.php," Patchstack wrote, adding that public scanning tools for the CVE are in circulation. pearcmd.php is part of PHP's PEAR package manager and is present on many servers, which makes it a common helper for turning file inclusion into code execution. "Traffic against this CVE is now running at more than ten times the volume we saw on the first evening," Patchstack said.

## Fixes for old versions too

The fix ships in WordPress 7.1.2 and in 24 older branches, from 7.0.6 back to 4.7.37. WordPress explained: "As a courtesy, the security fix was backported to all branches eligible to receive security fixes (currently through 4.7)." Sites with automatic background updates enabled will update on their own. Others should update at once from the Updates screen in the dashboard.

## What site owners should do

Site owners should confirm that the update has been installed, especially on sites where automatic updates are turned off or managed by a host. Hosting providers can also block requests that try to traverse paths or reach pearcmd.php. Because WordPress runs a large share of all websites, unpatched sites are likely to be targeted by automated attacks for a long time.

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/09/23/cve-2026-87902-wordpress-7-1-2-security-release/), 23 September 2026
