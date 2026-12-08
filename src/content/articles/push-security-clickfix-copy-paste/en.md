---
title: "Push Security blocks malicious copy and paste in the browser"
description: "The feature targets ClickFix-style attacks."
cover: "/images/library/lib-security-cctv/cover.webp"
coverAlt: "Surveillance camera on a pole"
coverCredit: "Photo: Holzklöppel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Surveillance_camera_in_K%C3%B6nigsdorf.jpg"
tags: [it-news, security, phishing, browsers]
date: 2025-12-18 11:15
---

Push Security has launched a feature that detects and blocks malicious copy-and-paste actions in the browser, aimed at ClickFix-style attacks. Help Net Security reported the launch on 18 December 2025.

## What ClickFix is

ClickFix attacks, also known as fake CAPTCHA attacks, trick people into copying malicious code from a fake web challenge, such as a CAPTCHA or a "page error" message, and running it on their own computer. Variants such as FileFix work in a similar way. Once the code runs, attackers can deliver malware, steal credentials and session cookies, and often deploy ransomware for double extortion.

According to reports cited in the announcement, ClickFix attacks grew by 400% year on year, and a separate study counted a 517% surge over six months. The Interlock ransomware group frequently uses the method and has been linked to breaches in financial services, healthcare, retail and state and local government.

## How the detection works

Push monitors copy events in the browser and tries to distinguish legitimate code, for example from GitHub or from security tools, from malicious scripts. When a malicious script is detected, the user is blocked from copying it, so it never reaches the command line. Push says the approach produces high-fidelity alerts with few false positives and does not get in the way of normal work.

The company lists three benefits: protection that covers all ClickFix variants, no blocking of legitimate copy and paste, and intervention before any malware is delivered. The feature is part of Push's browser-based security platform.

## ConsentFix

Push also announced ConsentFix, a ClickFix-style technique its researchers found the week before. It takes over accounts through copy and paste. If the user is already logged in, it needs no credentials and no multi-factor authentication, which means it can get around phishing-resistant sign-in methods such as passkeys.

## What Push says

Jacques Louw, Chief Product Officer at Push Security, said ClickFix is "now one of the most effective ways attackers have at their disposal" to steal business data and disrupt operations. According to Louw, the new feature "changes the game by stopping these attacks right where they start: in the browser."

Source: [Help Net Security](https://www.helpnetsecurity.com/2025/12/18/push-security-malicious-copy-and-paste-detection/), 18 December 2025
