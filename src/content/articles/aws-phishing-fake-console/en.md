---
title: "Phishers use fake AWS alerts to hijack accounts"
description: "Datadog says the links lead to a cloned AWS console sign-in page."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Work tables in the contest area of a hacker conference"
coverCredit: "Photo: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-news, security, phishing, cloud]
date: 2026-03-10 15:45
---

Attackers are sending fake AWS security alerts that lead to a convincing copy of the AWS Management Console sign-in page, where they steal credentials and likely MFA codes in real time. Datadog Security Labs published the research, and Help Net Security reported it on 10 March 2026. The campaign has been running since at least late February 2026.

## The lure

The emails pose as an "AWS Organization Security Email" and spoof the sender address noreply@security[.]aws. They warn about suspicious activity on the account and urge the recipient to act quickly, a classic pressure tactic.

The links lead to a high quality clone of the AWS console sign-in page. The phishing pages are hosted on typosquatted domains, names that look like AWS services or internal cloud tools. The domains were registered shortly before they were used, which makes them harder to catch with reputation based filters and slows down takedowns.

## Adversary in the middle

The phishing kit is an adversary-in-the-middle (AiTM) setup. Instead of only collecting a password, it acts as a live proxy between the victim and the real AWS sign-in service. Everything the victim enters, including the password and the one time code from an authenticator app, is passed on to AWS in real time, while the attacker captures it along with authentication tokens. Because the login really succeeds, the victim may not notice anything wrong.

This technique defeats common forms of multi-factor authentication, such as codes from an app or SMS, because the attacker uses the code immediately.

## Fast follow-up

The attackers moved quickly. "In one observed case, the operator authenticated to a compromised AWS account within 20 minutes of credential submission," the Datadog researchers wrote. The login came from 185.209.196[.]132, an exit node of the Mullvad VPN service.

Datadog did not describe what the attacker did inside the account. Possible impacts of such access include viewing sensitive data, changing resources, launching new infrastructure, and creating new IAM users to keep access later.

## A shared kit

The researchers found two more servers running the same phishing kit's admin panel. They were linked to newly created domains that impersonate Microsoft 365 and Apple iCloud, which were not yet live. Datadog believes the kit may be shared among several groups of attackers.

## How to defend

Datadog and Help Net Security recommend:

- watching for unusual AWS console logins, such as sign-ins from VPN exit nodes or new locations
- enforcing strong MFA, in particular hardware security keys, which an AiTM proxy cannot relay because they are bound to the real website
- training staff to treat urgent cloud security alerts with suspicion and to open the console directly instead of following email links

## Why it matters

Cloud admin accounts give attackers access to whole environments, not just a single mailbox. As phishing kits that bypass code based MFA become easier to obtain, phishing resistant authentication is becoming a basic requirement for anyone with access to cloud consoles.

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/03/10/aitm-phishing-aws-accounts/), 10 March 2026
