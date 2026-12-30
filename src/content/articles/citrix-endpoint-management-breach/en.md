---
title: "Citrix tells all Endpoint Management customers to change credentials after cloud breach"
description: "An attacker copied customer data from the cloud service on December 24. Passwords, tokens and certificates stored in it should be replaced by every customer."
cover: "/images/library/lib-hw-server/cover.webp"
coverAlt: "Blade servers in a rack"
coverCredit: "Photo: devopstom / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Viglen_blade_servers.jpg"
tags: [it-news, security, cloud]
date: 2026-12-30 07:47
image: /articles/citrix-endpoint-management-breach/share.jpg
---

An attacker broke into Citrix Endpoint Management on December 24, 2026 and copied customer data, Citrix disclosed on December 28. Companies use this cloud service to manage employees' phones and laptops. Only some customers were affected, but Citrix asks every organization to replace all the credentials it has set up in the service, including those it has not contacted.

## What may have been exposed

The Hacker News reports that the attacker took over one cloud server and from there reached service credentials, customer databases and backups. Depending on the customer, the exposed data can include:

- user names, email addresses and mobile numbers
- device details, including location history
- directory and gateway settings
- passwords, access tokens, certificates and keys

For affected customers, Citrix treats every key and credential stored in the service as exposed, even the encrypted ones. It has not said how many organizations are involved, who the attacker was, or whether the stolen data has been decrypted or used.

## An old component opened the door

The break-in started with CVE-2026-90436, a known flaw in Apache Axis 1.4. Axis is an old software library for communication between programs. The Axis project said on November 6 that it would not fix the retired 1.x version. The US security agency CISA rated the flaw 9.8 out of 10 and put it on its list of actively exploited vulnerabilities on November 18, which was 36 days before the break-in.

Citrix has not explained when it noticed that its own service was exposed, or what protection it had in the meantime.

Since then it has blocked the attacker, moved the service to newly built servers, patched the faulty component and replaced the keys it manages itself. It has seen no evidence that other Citrix products or services were accessed.

## Self-hosted servers need a patch

Attacks have also been seen against XenMobile Server, the version that customers run themselves. Citrix says the cloud data theft did not involve these servers, but they need their own update:

- branch 10.15: Rolling Patch 15 Hotfix or later
- branch 10.16: Rolling Patch 10 Hotfix or later

If you already run Rolling Patch 15 or 10, check that the hotfix is included, because the notes of the base releases list no security fixes.

## Why it matters for your business

If your company uses the cloud service, do the following even if Citrix has not written to you:

- Replace API keys and access tokens, including the Apple VPP and DEP tokens used for buying apps and enrolling devices.
- Reset the Active Directory and Entra ID accounts connected to the service, including the LDAP service account.
- Change the Wi-Fi and VPN passwords sent to devices through policies.
- Renew the Apple push certificate (APNs) with the same organization name and the same Apple ID. With a different Apple ID, all devices must be enrolled again.
- Look for unknown devices and accounts since December 24.
- Warn colleagues about phishing that uses their name, email address or phone number.

Ask a lawyer or your data protection officer whether the stored data counts as personal data and whether you must report the incident yourself. Under GDPR the deadline for telling the authority is generally 72 hours from the moment you learn of a breach.

Source: [The Hacker News](https://thehackernews.com/2026/12/citrix-says-hacker-stole-customer-data.html)
