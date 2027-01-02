---
title: "Foxit confirms Admin Console breach and tells customers to revoke Microsoft Entra secrets"
description: "Attackers used stolen keys to sign in to Foxit apps in about 100 Microsoft tenants within 16 minutes. The hotfix does not revoke keys already taken."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Network switches with patch cables"
coverCredit: "Photo: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-news, security, cloud]
date: 2027-01-02 07:41
image: /articles/foxit-admin-console-breach/share.jpg
---

PDF software maker Foxit has confirmed a coordinated attack on its systems, including the Foxit Admin Console that companies use to manage licences and users. Attackers reached integration settings and credentials of certain customers, and Foxit is asking Admin Console customers who use Microsoft Entra to revoke the related app secrets right away.

The Hacker News reported the case on January 1, 2027. The investigation is still running, and the number of affected customers is not known.

## What went wrong

Foxit's advisory blames a "cross-tenant authorization vulnerability in Foxit Admin Console." In a shared cloud service, each customer's data should be closed off from the others. A flaw of this type lets someone cross that line.

Many companies connect the console to Microsoft Entra, Microsoft's identity service, for single sign-on and to synchronise their user lists. The connection uses a client secret, which works like a password for an application. Whoever holds it can sign in as that application, without any employee's password.

Foxit has released an emergency hotfix for the flaw. It does not cancel credentials that were already exposed, so customers have to do that themselves.

## How the attack unfolded

The timeline, based on Foxit's statement and data from security company Huntress:

- November 24, 2026: first sign of unauthorised activity linked to the incident
- December 29: Foxit detects unusual activity in the Admin Console
- December 31, between 07:18 and 07:34 UTC: one IP address makes 591 sign-ins to Foxit apps in 100 tenants
- December 31: Foxit blocks known attacker addresses and starts notifying customers

Huntress saw two passes. First the attackers tested each secret with one request. Where it worked, they then asked for access to other Microsoft services, including Azure Resource Manager, Key Vault, Storage and Exchange Online. Across its own customers Huntress counted 400 attempts, 237 of them successful.

A successful sign-in does not mean the attacker could read everything. What is exposed depends on the permissions the company gave to the app.

## What could have been exposed

"An exposed client secret could allow access to directory information through Microsoft Graph," Foxit says. If the app had only basic read permissions for users and groups, the likely exposure is the list of employees and groups. If it also had mail permissions or an Azure role, Foxit's guidance is to start a full investigation.

Foxit is still checking whether other data, integrations or systems were affected.

## Why it matters for your business

If your company uses the Foxit Admin Console with Entra, these are the steps Foxit recommends:

1. Search the sign-in logs for the address 149.88.98.71.
2. Revoke the client secret of the app created for Foxit single sign-on or directory sync, and any older Foxit secrets.
3. Pause directory sync, and do not create a new secret until Foxit says so.
4. Review the app's permissions and its activity, especially on December 31.
5. Export the audit and sign-in logs before they expire.

Deleting the secret stops directory sync. Single sign-on keeps working unless you also disable the enterprise app.

If you do not use Foxit, the case is still a good reason to list the third-party apps connected to your Microsoft tenant. Give each app only the permissions it needs, set an expiry date for secrets and delete the ones nobody uses. Ask your IT provider who receives an alert when an app signs in from an unknown address, because many companies monitor only the accounts of people.

Source: [The Hacker News](https://thehackernews.com/2027/01/foxit-confirms-admin-console-breach.html), [Secure.com](https://www.secure.com/news/foxit-breach)
