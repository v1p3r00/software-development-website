---
title: "Ivanti, SAP and WatchGuard patch three maximum-severity flaws that need no login"
description: "Ivanti ITSM, SAP Commerce Cloud and SAP's Kyma API Gateway each had a CVSS 10.0 bug. WatchGuard fixed 46 CVEs in its firewalls and management software."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-news, security]
date: 2026-12-10 07:30
---

Three widely used enterprise software vendors released security fixes on 8 December 2026 that include three vulnerabilities with the maximum CVSS score of 10.0, all exploitable without logging in. Ivanti patched its IT Service Management (ITSM) product, SAP fixed flaws in Commerce Cloud and in the API Gateway of its Kyma runtime, and WatchGuard addressed 46 CVEs across its Firebox firewalls and management software, The Hacker News reported.

Ivanti and WatchGuard said they have seen no attacks using these flaws. The report does not say whether any of SAP's bugs have been exploited.

## Ivanti: remote code execution in ITSM

The most serious Ivanti bug, CVE-2026-126124, lets an attacker with no account on the system run code remotely. It stems from the deserialisation of untrusted data. The same patches fix three SQL injection flaws, each rated 8.8, that require an authenticated account.

Ivanti fixed its cloud instances on 8 November with version 2026.3.1.3. On-premises customers running releases 2025.3, 2025.4, 2026.1 or 2026.2 need to install the "Nov 2026 Security Patch," which was published on 8 December.

Ivanti also fixed two flaws in Virtual Traffic Manager (vTM). CVE-2026-141275, rated 9.8, lets a remote attacker bypass administrator authentication and take full admin control. A second flaw, CVE-2026-142393, lets someone who already has admin access run operating system commands. Versions 22.9R6 and earlier are affected, and 22.9R7 fixes both. Until they can upgrade, administrators should limit access to trusted IP addresses and keep the admin panel on a dedicated internal interface. Attackers exploited a similar vTM bypass in 2024.

Ivanti said AI tools used in its security testing helped find some of the flaws, without saying which. Its advisories credit Mohamed Elawadly and Paweł Bednarz with reporting all six. This is not the first critical batch for the ITSM product this year. In September, SecurityWeek reported that Ivanti fixed eight bugs in Neurons for ITSM, six of them critical.

## SAP: two CVSS 10.0 flaws

SAP's December patch day contains 32 new security notes, two GitHub advisories and four updates to earlier notes, with eight critical entries in total.

- **CVE-2026-120171** affects SAP Commerce Cloud deployments on COM_CLOUD 2211-JDK21 where the yForms modules are enabled and a configuration issue exposes the component externally. An unauthenticated attacker can perform unauthorised operations, including changing content. The fix is patch 2211-jdk21.21, and applications must be rebuilt and redeployed.
- **CVE-2026-120164** affects the SAP BTP Kyma Runtime API Gateway. When permissive and restrictive APIRule v2 rules overlap, the gateway does not enforce authorisation correctly, so unauthenticated users can read or modify backend data. Versions 3.12.1 and earlier are affected, and 3.12.2 fixes it.

Security firm Onapsis said three of the notes it contributed came from a collaboration with XBOW, but it did not say whether AI found the flaws.

## WatchGuard: firewalls and management server

WatchGuard's 46 CVEs cover Fireware OS on Firebox firewalls and WatchGuard System Manager (WSM). Updating firewalls does not fix WSM, which needs its own update to version 2026.5.

In WSM, CVE-2026-142511 (CVSS 9.9) lets an unauthenticated remote attacker read sensitive configuration data and change server settings or credential store entries through an exposed management interface. CVE-2026-129093 (CVSS 9.3) gives unauthenticated access to stored Log Server encryption keys and CA-signed certificates with their private keys.

On the firewalls, CVE-2026-93887 (CVSS 9.3) is a pre-authentication memory corruption bug in VPN code that can lead to code execution on devices with Mobile VPN using IKEv2 with EAP-MSCHAPv2. CVE-2026-133164 (CVSS 9.3) is a heap flaw in the iked VPN process that needs no special configuration. An earlier flaw in the same process was exploited in 2025. CVE-2026-129183 (CVSS 9.5) allows an attacker positioned between a centrally managed Firebox and its Management Server to crash the connection process and possibly run code as root. Fixes are in Fireware 2026.5 or 12.12.5, but no fixed release is listed for CVE-2026-129183 on T15 and T35 models running 12.0 or later. None of the WatchGuard advisories lists a workaround.

## Why it matters for your business

Each of these products sits in a sensitive place: service desks hold user and asset data, Commerce Cloud runs online shops, API gateways guard backend systems and firewalls protect the network edge. Bugs that need no login in such products tend to attract attackers quickly once details circulate, as earlier Ivanti and WatchGuard cases showed.

Priorities for IT teams: install Ivanti's on-premises ITSM patch and confirm cloud instances run 2026.3.1.3 or later, move vTM to 22.9R7, check whether SAP yForms is exposed and redeploy with the fix, upgrade the Kyma API Gateway and review overlapping APIRule v2 rules, and update both WatchGuard firewalls and WSM. Owners of T15 or T35 Fireboxes should watch for a fix for CVE-2026-129183.

Source: [The Hacker News](https://thehackernews.com/2026/12/ivanti-sap-and-watchguard-patch.html), [SecurityWeek](https://www.securityweek.com/ivanti-patches-critical-flaws-across-enterprise-security-products/)
