---
title: "MadApe phishing kit takes Microsoft 365 access without a password"
description: "Group-IB says it abuses device code sign-in to get access and refresh tokens."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Network cables plugged into a switch"
coverCredit: "Photo: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-news, security, malware]
date: 2026-11-30 12:15
---

A phishing kit called MadApe takes over Microsoft 365 accounts without ever asking for a password. Instead, it tricks victims into approving a sign-in through Microsoft's own device code flow. Group-IB researchers Mansour Alhmoud and Faraz Ali documented the kit, and Sinisa Markovic reported on their findings for Help Net Security on 30 November 2026.

## How the attack works

The attack starts with a phishing email that carries a PDF dressed up as a SharePoint file-sharing notice, often with the target's own branding or email signatures. The PDF links to an intermediate page, either a SharePoint-style access page or a human verification challenge. The challenge is picked at random from a custom CAPTCHA, text entry, image selection or a press-and-hold button, which helps the page slip past automated security scanners.

The victim is then shown a device code that the kit has requested from Microsoft. Clicking it copies the code, and an "Open File" button sends the victim to microsoft.com/devicelogin to paste it and sign in. In the background, the kit keeps polling Microsoft's token endpoint. Once the victim signs in, it collects an access token and, where possible, a refresh token that keeps access alive.

The phishing pages never ask for a password. Because the sign-in happens on a genuine Microsoft domain, the researchers say it looks more trustworthy than classic credential phishing, and a successful sign-in may also satisfy multi-factor authentication.

## Lures and languages

The templates imitate SharePoint, OneDrive, Microsoft Teams, Adobe Acrobat, DocuSign and Microsoft sign-in pages. One German Teams lure uses a voicemail notification. Lures exist in at least nine languages, including English, French, Hebrew, Finnish and Icelandic, and mostly talk about payments, invoices, contracts and account statements. Hebrew emails targeted recipients in Israel. Group-IB describes the templates as "frontend variations of the same phishing framework."

## Infrastructure

The operator panel, whose login page gave the kit its name, appeared on at least five domains, the earliest on 19 August 2026 on a server in Germany. Group-IB mapped 155 root domains and found the kit on 97 of them. Most were registered between mid-June and late August 2026, 86.4 percent through the registrar Dynadot. Nine legitimate websites that hosted redirect pages were probably compromised. Group-IB has not linked the campaign to a known group.

## How to defend

Organisations that do not need the device code flow should block it with Conditional Access policies in Microsoft Entra ID. Users should treat any unexpected request to enter a device code with suspicion. Group-IB has published YARA rules and indicators of compromise in its [report](https://www.group-ib.com/blog/madape-microsoft-device-code-phishing-kit/).

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/11/30/madape-phishing-kit-microsoft-365-device-code/), 30 November 2026
