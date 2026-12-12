---
title: "Exposed ransomware staging server reveals 238 compromised FortiGate firewalls in 27 countries"
description: "SOCRadar found a misconfigured attacker server holding stolen FortiGate configurations, session cookies and Contracon ransomware tools tied to 238 hacked firewalls."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-news, security, fortinet, ransomware]
date: 2026-12-12 07:21
image: /articles/fortigate-238-firewalls-ransomware-server/share.jpg
---

A misconfigured server used by a ransomware operator has exposed the scale of a campaign against Fortinet firewalls, revealing 238 compromised FortiGate devices in 27 countries. Threat intelligence firm SOCRadar identified the exposed staging server, and BleepingComputer reported the findings this week, followed by SC Media on Friday, 11 December. The server held stolen firewall configurations, session cookies and the attacker's own ransomware tools.

According to the reports, the data on the server was collected between 3 and 7 October 2026. The reports do not give a breakdown by country or name the affected organizations.

## What was on the server

The staging server acted as a working directory for the operation. Alongside the stolen FortiGate configuration files, which typically contain network layouts, VPN settings and account details, it held session cookies that could let the attacker reuse authenticated sessions without passwords.

It also contained the attacker's toolkit. The ransomware is called Contracon and is described as a modified version of the encryptor used by The Gentlemen ransomware group. The server also hosted data theft tools linked to an operation known as Krybit. The findings do not attribute the campaign to a named group beyond those tool links.

## How the attackers held on

The most worrying detail for defenders is how the attacker kept access. On compromised firewalls, the operator created rogue administrator accounts, including one named "forticloud-sync," a name chosen to blend in with legitimate Fortinet cloud features.

The attacker then abused FortiOS Automation Stitches, a built-in feature that runs actions automatically when certain events happen, to recreate those accounts if an administrator deleted them. That means simply removing a suspicious account is not enough to clean a device.

How the attacker first got in is not confirmed. Researchers suspect the exploitation of authentication bypass vulnerabilities that Fortinet patched in early 2025, but no CVE identifiers were given.

## From the firewall to the network

Once in control of a firewall, the attacker used VPN connections to move into internal networks. The targets there were Windows domains, VMware vCenter servers and Veeam backup infrastructure. That pattern is typical for ransomware crews: take over identity systems, reach the virtualization layer where servers can be encrypted in bulk, and go after backups so victims cannot easily recover.

## Why it matters for your business

Firewalls and VPN gateways remain one of the most common ways into corporate networks, and this case shows that a patched device can still be compromised if an attacker got in earlier and planted persistence. If you run FortiGate, check every device for administrator accounts you do not recognize, especially ones with names that imitate Fortinet services. Review all Automation Stitches and remove any you did not create.

SOCRadar recommends rotating all credentials stored on or used by the firewall, including VPN accounts, and restricting access to the management interface. Given the targets, it is also worth checking vCenter and Veeam logs for unexpected logins and making sure at least one backup copy is offline or immutable. Organizations that had unpatched FortiGate devices exposed in 2025 should treat them as potentially compromised until proven otherwise.

Source: [BleepingComputer](https://www.bleepingcomputer.com/news/security/exposed-ransomware-server-reveals-238-compromised-fortigate-firewalls/), [SC Media](https://www.scworld.com/brief/exposed-server-reveals-campaign-targeting-fortinet-firewalls-with-contracon-ransomware)
