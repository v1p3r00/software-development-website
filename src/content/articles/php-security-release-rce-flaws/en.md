---
title: "PHP ships another security release, fixing four potential remote code execution flaws"
description: "The December 2026 PHP updates fix four use-after-free and memory bugs rated 9.2, a PHP-FPM privilege escalation and a disk exhaustion bug."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Network switches with patch cables"
coverCredit: "Photo: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-news, security, php, web-development]
date: 2026-12-18 07:42
image: /articles/php-security-release-rce-flaws/share.jpg
---

The PHP project has published another round of security updates, its third significant security release in about two months. The fixes, reported by The Hacker News on 17 December 2026, cover six vulnerabilities: four that could lead to remote code execution, one privilege escalation in PHP-FPM and one bug that can exhaust disk space. Administrators running PHP on public web servers are advised to update promptly.

## The flaws

Four of the bugs carry a CVSS score of 9.2:

- **CVE-2026-129481**: a use-after-free triggered during session cleanup. The Hacker News describes it as an incomplete fix for CVE-2026-109619, a flaw from the October release that has seen limited active exploitation.
- **CVE-2026-129496**: a use-after-free in the timezone cache that an unauthenticated remote attacker can reach. Exploitation needs a specific startup diagnostic, file-based error logging and an early request diagnostic.
- **CVE-2026-129182**: a use-after-free caused by repopulating the last fatal error backtrace. This one affects PHP 8.5.
- **CVE-2026-150691**: incomplete cleanup that leads to memory corruption if a process is killed while code is being compiled.

Two more round out the list. **CVE-2026-129291** (CVSS 8.8) is a use-after-free that lets an attacker who controls an unprivileged PHP-FPM worker run commands as the FPM master process, which usually runs as root. **CVE-2024-8928** (CVSS 8.7) lets unauthenticated requests make startup fail and leave temporary files behind, which can fill a disk or use up inodes.

## Which versions to install

The fixes are spread across several point releases. The newest versions named in the advisories are PHP 8.2.37, 8.3.38, 8.4.29, 8.5.14 and 8.6.1. The Hacker News notes that no fix is listed for CVE-2026-129291 in PHP 8.1.20 to 8.1.34, the unsupported 8.1 branch. The PHP project has not reported exploitation of the six new flaws in the wild.

## A busy autumn for PHP security

This release follows two others. On 21 October, PHP moved up an emergency release after details leaked a day early. That update fixed two critical flaws, CVE-2026-109618 and CVE-2026-109619, both rated 9.2, which Wiz Research had reported in August. According to Notebookcheck, servers running PHP as an Apache module (mod_php) were hit hardest, because PHP validated full code execution against mod_php with default memory and input limits.

A month later, on 19 November, PHP 8.5.13, 8.4.28, 8.3.37 and 8.2.36 fixed 18 CVEs, according to BleepingComputer, including a critical PHP-FPM request smuggling issue. Now part of the work in that cycle is being revisited, as one of the December bugs completes an earlier fix.

## Why it matters for your business

- PHP still runs a large share of websites, shops and internal tools. Check every server and container image, not only the main web host.
- Update to the latest release in your branch. Linux distributions often backport fixes under older version numbers, so check changelogs for the CVE IDs.
- Systems still on PHP 8.1 or older are out of support. Plan an upgrade, or use a vendor that provides backported patches.
- Keep PHP-FPM listeners off untrusted networks and review whether diagnostic and logging options are enabled in production.

Source: [The Hacker News](https://thehackernews.com/2026/12/php-patches-four-potential-rce-flaws.html), [Notebookcheck](https://notebookcheck.net/PHP2Shell-Critical-PHP-flaws-hit-mod_php-servers-hardest.1430514.0.html), [BleepingComputer](https://bleepingcomputer.com/news/security/php-security-updates-fix-18-flaws-including-critical-rce-bugs)
