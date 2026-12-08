---
title: "Device code phishing targets Microsoft 365 accounts"
description: "Proofpoint says attackers abuse the OAuth device authorisation flow."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Work tables in the contest area of a hacker conference"
coverCredit: "Photo: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-news, security, phishing]
date: 2025-12-18 15:45
---

Attackers are increasingly using device code phishing to take over Microsoft 365 accounts, according to security company Proofpoint. Help Net Security reported the findings on 18 December 2025. Proofpoint says both state-aligned and financially motivated groups use the technique.

## How the attack works

The attack abuses the OAuth 2.0 device authorisation grant, a legitimate Microsoft sign-in flow meant for devices such as smart TVs that have no keyboard. The target is either asked to request a one-time code or is given one to copy. The target then enters it on the genuine Microsoft page, microsoft.com/devicelogin, and signs in. The instructions come from an attacker-controlled site that shows the targeted company's branding. Once the victim signs in, the attacker's session receives access to the account, and users who do not know the flow may not notice.

Because the victim signs in on a real Microsoft page, the method gets around multi-factor authentication. Proofpoint describes it as part of a shift from simple password theft to the abuse of modern authentication flows.

## The lures

The campaigns usually start with an email from an attacker-controlled or compromised address, with a link or a QR code. Two campaigns used salary-themed notifications. Another began with a harmless "conversation starter" email sent from a compromised Zambian government address to someone at a US university.

## The tools

Red team tools called SquarePhish and SquarePhishV2 help attackers deal with the short lifetime of device codes, which allows larger campaigns. A phishing kit called Graphish is shared for free on hacking forums. It uses Azure app registrations and reverse proxies for adversary-in-the-middle attacks and needs little technical skill.

"While this is not necessarily a novel technique, it is notable to see it used increasingly by multiple threat clusters," the Proofpoint researchers said.

## How to defend

Proofpoint's strongest recommendation is a Conditional Access policy that blocks the device code flow for all users, tested first in report-only mode. Where that is not possible, organisations can allow the flow only for approved users, operating systems or IP ranges, and require sign-ins from compliant or registered devices. Employee training also helps. Proofpoint expects the abuse of OAuth flows to keep growing as phishing-resistant FIDO authentication spreads.

Source: [Help Net Security](https://www.helpnetsecurity.com/2025/12/18/microsoft-365-device-code-phishing/), 18 December 2025
