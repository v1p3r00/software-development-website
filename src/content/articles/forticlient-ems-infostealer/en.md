---
title: "Attackers use a FortiClient EMS flaw to spread an infostealer"
description: "CVE-2026-35616 is an access control bug in the endpoint management server."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-news, security, vulnerabilities, malware]
date: 2026-05-29 15:15
---

Attackers are exploiting a known flaw in Fortinet's FortiClient Enterprise Management Server (EMS) to push a new credential stealer onto company computers. Help Net Security reported on 29 May 2026 on the campaign, which Arctic Wolf Labs observed in May and described in a blog post on 27 May.

## The vulnerability

The flaw, CVE-2026-35616, is an improper access control bug in FortiClient EMS, the server companies use to manage FortiClient on their endpoints and push VPN and security policies to them. It lets attackers bypass API authentication and authorisation. According to Arctic Wolf, "specially crafted HTTP requests" sent to certain EMS endpoints without valid credentials are processed as administrative actions.

The bug is not new. Fortinet was notified on 31 March 2026 after it had been seen exploited in the wild, and disclosed it publicly in early April after Defused Cyber spotted zero-day attacks. Servers that were never updated remain exposed.

## How the attack works

After gaining admin-level access to an EMS server, the attackers changed the remind_upgrade_after setting and inserted a malicious script into a Remote Access Profile and endpoint policy. The trick uses the management server against its own clients. When a managed computer then opened an IPsec VPN tunnel, FortiClient ran the script, which used PowerShell to download and start a file called FortiEndpoint_Patch.exe.

The name was meant to look like a routine Fortinet update. In reality the file is a Windows credential stealer compiled with MinGW, which Arctic Wolf named EKZ Infostealer.

## What the stealer takes

EKZ targets browsers based on Chromium and Gecko, the engine behind Firefox, as well as email clients. It collects session cookies, saved passwords and autofill data, including card details, addresses and phone numbers, and it gets around Chrome's encrypted storage. The stealer writes everything to a log file. A separate PowerShell script then sends the log over plain HTTP to a server at 83.138.53[.]110.

Stolen session cookies are especially valuable, because they can let attackers into accounts without a password or a second factor.

## What to do

Arctic Wolf recommends upgrading FortiClient EMS to a fixed version as soon as possible and restricting access to the EMS management port 8013 to trusted IP ranges. Administrators should look in EMS logs for "Certificate not found in request header" followed by a successful update from "fortinet-ca2," and watch for unexpected Remote Access Profile changes, logins from Tor or rented servers, and PowerShell started by fortitray.exe or ipsec.exe. On endpoints, the files C:\ProgramData\log.txt and POST traffic to the attackers' address are signs of infection.

Organisations that find traces should also treat browser sessions and saved passwords on affected machines as compromised and reset them.

Also reported by: [Arctic Wolf](https://arcticwolf.com/resources/blog-uk/forticlient-ems-exploited-cve-2026-35616-to-deliver-ekz-infostealer-disguised-as-a-fortinet-patch/)

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/05/29/forticlient-ems-vulnerability-infostealer/), 29 May 2026
