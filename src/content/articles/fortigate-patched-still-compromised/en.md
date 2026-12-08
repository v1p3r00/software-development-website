---
title: "Patched FortiGate firewalls may still fall to CVE-2025-59718"
description: "The bypass may persist in releases marked as fixed."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-news, security, vulnerabilities]
date: 2026-01-21 22:15
---

FortiGate firewalls that had already received the fix for a critical authentication bypass are still being compromised, Help Net Security reported on 21 January 2026. Administrators and the security company Arctic Wolf describe attackers logging in through FortiCloud single sign-on and creating new administrator accounts on fully patched devices.

## The original flaw

CVE-2025-59718 is an authentication bypass in FortiCloud SSO that attackers exploited in December 2025. Fortinet fixed it in FortiOS 7.6.4 and later, 7.4.9 and later, 7.2.12 and later, and 7.0.18 and later.

## Reports from administrators

An administrator posted on Reddit that a FortiGate running 7.4.9, a fixed version, showed a malicious SSO login followed by the creation of a new local admin account. Two other users replied that they had seen the same thing on their devices.

## What Arctic Wolf saw

Arctic Wolf said it observed a new cluster of automated activity starting on 15 January 2026 that affected fully patched devices. The pattern was consistent:

- SSO logins as the account cloud-init@mail.io, from IP addresses at DigitalOcean, Kaopu Cloud in Hong Kong and Cloudflare
- export of the full device configuration through the web interface
- creation of extra admin accounts with names such as secadmin, itadmin, support, backup, remoteadmin or audit

Arctic Wolf said it had not confirmed how the attackers got their initial access.

## What to do

The recommended steps are to block internet access to administrative interfaces, or restrict them to trusted IP addresses with a local-in policy, and to disable FortiCloud SSO where it is not needed. Organisations that find signs of compromise should restore a known clean configuration and rotate credentials, including LDAP and Active Directory accounts that the firewall stores or uses.

Because the attackers exported full configurations, any secrets in those files should be treated as exposed.
Also reported by: https://arcticwolf.com/resources/blog/arctic-wolf-observes-malicious-configuration-changes-fortinet-fortigate-devices-via-sso-accounts/

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/01/21/patched-fortigate-compromised-via-cve-2025-59718/), 21 January 2026
