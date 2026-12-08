---
title: "FIDO Alliance works on phishing-resistant phone number checks"
description: "PNPV is meant to replace SMS one-time passwords with an interoperable method."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Work tables in the contest area of a hacker conference"
coverCredit: "Photo: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-news, security, mobile]
date: 2026-12-05 20:45
---

The FIDO Alliance, the industry group behind passkeys, has started work on a standard for checking that someone really holds a phone number without sending them an SMS code. The effort is called Phone Number Possession Verification (PNPV). Help Net Security reported the announcement on 7 December 2026.

## Why SMS codes are a problem

One-time passcodes sent by text message are still the most common second factor. According to the announcement, 83 percent of US adults who turn on multi-factor authentication use SMS codes. Yet those codes can be phished, intercepted and obtained through social engineering, which leads to account takeovers.

Andrew Shikiar, executive director and CEO of the FIDO Alliance, put it bluntly: "SMS one-time passcodes are one of the most exploited weak points in online security today." He added: "You are only as strong as your weakest link, and for too many services that link is still the SMS code."

## How PNPV would work

Instead of a code that a user types in, PNPV relies on cryptographic attestations backed by mobile carriers, combined with zero-knowledge proofs. These let a phone prove it holds a given number without necessarily revealing the number itself.

Each website or app that asks for verification would receive a unique, scoped pseudonymous identifier. That design is meant to prevent tracking across sites, and it also keeps carriers from learning which apps a user signs in to. The planned use cases include opening an account, second-factor checks and account recovery, all moments where SMS codes are used today.

## Who is involved

The work builds on concepts from FIDO's mobile operating system members and on early design work for a phone number possession API. Google, which first offered cryptographic phone number verification on Android, is credited as the origin of the idea. The FIDO Alliance says it will work with the W3C, the Linux Foundation and carrier organisations, though no individual carriers were named. A subgroup of the FIDO2 Technical Working Group is writing the protocols.

## What comes next

The announcement gives no timeline. The goal is a method that works the same way on iOS, Android and the web. If carriers and platforms adopt it, PNPV could do for phone number checks what passkeys are doing for passwords, but its success depends on many carriers taking part.

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/12/07/fido-alliance-pnpv-solution/), 7 December 2026
