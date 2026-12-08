---
title: "1Password breached through a hijacked employee GitHub account"
description: "The attacker copied some customer names and emails and private source code. Vaults were not part of the report."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-news, security, data-breach]
date: 2026-11-26 10:45
---

Password manager maker 1Password has disclosed a security incident in which an attacker used an employee's corporate GitHub account to push malicious code to backend services and download customer account records. The company says password vaults were not touched. Sinisa Markovic reported on the disclosure for Help Net Security on 26 November 2026.

## What happened

According to 1Password, the attacker gained access to the employee's GitHub account, reached the company's source code and pushed malicious code to backend services. That code downloaded administrative data about customers. 1Password says it began investigating on 19 November 2026. The disclosure does not say how the account was compromised.

## What was exposed

For "a subset of our users", the attacker obtained account records containing name, email address, account and user IDs, the account creation date and the last sign-in time. 1Password did not say how many people are affected. The attacker also obtained public keys and parameters of the SRP sign-in protocol. The company says the keys are "public by design" and that the SRP parameters "cannot be used to access your account." For a smaller group, tokens from invitation, provisioning and recovery emails were exposed. These only work together with an SSO sign-in or a six-digit code. Source code from private repositories was also taken, which according to 1Password "contains no user secrets."

The key statement is about vaults: "At no time were customer vault contents accessed by, or available to, the attacker." Vault keys and account recovery keys were not reached either.

## The response

1Password disabled the compromised account, revoked the stolen token and removed the attacker's access. It rotated or revoked credentials that may have leaked, including secrets in its CI/CD build pipeline. Recovery codes were lengthened from six digits to ten alphanumeric characters. The company contacted the affected users, tightened controls on GitHub, CI/CD and employee devices, and hired outside experts to check the cleanup. It says it has found no sign of account takeovers using the exposed tokens.

## What users should do

1Password says no account changes are required. Because names and email addresses leaked, users should be wary of unexpected emails, texts or calls that claim to come from 1Password, especially ones about invitations or account recovery. The incident shows that developer accounts and build pipelines are now a main target, even at security companies.

Also reported by [1Password](https://1password.com/blog/update-on-nov-2026-security-incident).

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/11/26/1password-breach-github-customer-records/), 26 November 2026
