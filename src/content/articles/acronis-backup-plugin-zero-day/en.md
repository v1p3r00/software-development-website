---
title: "Another Acronis backup plugin zero-day is exploited"
description: "The high-severity authorisation flaw can expose sensitive information."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Work tables in the contest area of a hacker conference"
coverCredit: "Photo: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-news, security, vulnerabilities]
date: 2026-12-04 11:15
---

Acronis has patched a second zero-day vulnerability in its Backup plugin for web hosting control panels, and says it has been exploited "in the wild in limited, targeted attacks." The flaw, CVE-2026-87887, affects the Backup plugin for cPanel and WHM and the Backup extension for Plesk on Linux. Ionut Arghire reported on it for SecurityWeek on 4 December 2026.

## The vulnerability

Acronis describes the bug as an improper authorization issue that can lead to the disclosure of sensitive information. It has a CVSS score of 7.5, which counts as high severity. According to the advisory, a remote attacker without privileges can exploit it with low complexity and without any user interaction. It does not affect the integrity or availability of the system. Acronis has not shared further technical details.

The plugins connect hosting servers to Acronis cloud backup, so they run on servers that host many customer websites. Information leaked from such a plugin could help an attacker go further.

## Fixed versions

The fixes are Backup plugin version 1.9.3.1031 and Backup extension for Plesk 1.8.12.659 for Linux. Plesk users should install the extension manually if the update does not yet show in the Plesk Extension Catalog.

Versions 1.9.4 up to build 1.9.4.1022 of the Backup plugin are also affected, and there is no patch for them yet. Acronis advises users of those builds to go back to 1.9.3 until a fix is released. Administrators should also look for unexpected changes to protection plans and for unknown commands set in the Backup Options.

## Second zero-day in three months

This is the second exploited flaw in the plugin in three months. In September Acronis patched CVE-2026-87886, an insecure file permissions issue that allowed local privilege escalation, and warned then that it had been exploited as well.

The US Cybersecurity and Infrastructure Security Agency added the new flaw to its Known Exploited Vulnerabilities catalog on the day of the patch. Federal civilian agencies must fix it by 17 December under binding operational directive BOD 26-04. The catalog is also widely used by private companies to decide which patches to apply first.

Also reported by [Acronis](https://security-advisory.acronis.com/advisories/SEC-12645).

Source: [SecurityWeek](https://www.securityweek.com/another-acronis-backup-plugin-zero-day-exploited-in-attacks/), 4 December 2026
