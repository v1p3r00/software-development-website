---
title: "1Password traces November breach to a fake job interview and will retire its corporate Linux laptops"
description: "A developer ran a booby-trapped coding test on a personal PC. The attacker pivoted to a work Linux machine, stole a GitHub token and pushed code to production."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-news, security, 1password, linux]
date: 2026-12-19 07:47
image: /articles/1password-breach-fake-job-interview/share.jpg
---

Password manager maker 1Password said on December 17, 2026 that the breach it disclosed in November started with a fake job interview. In its root cause analysis, the company describes how a developer ran a malicious "live coding challenge" on a personal computer, how the attacker moved from there to the developer's corporate Linux machine, and how a stolen GitHub token was used to push code to production. As a result, 1Password is retiring Linux computers from its internal device fleet.

## A recruiter on LinkedIn

According to the report, summarised by BleepingComputer, a "recruiter" contacted a 1Password developer on LinkedIn in early November about a backend role at a large European fintech company. On November 14, the developer downloaded a repository to a personal computer for the coding test. It contained the attacker's code.

The attacker then used an SSH connection that was already open from the personal computer to the developer's 1Password Linux device. That work machine, in the company's words, "only had partial security tooling deployed." From it the attacker took the developer's GitHub CLI OAuth token for 1Password's internal GitHub organization.

## From token to production

With the token, the attacker cloned private repositories and stole CI/CD secrets and GitHub App private keys. The Hacker News reports that three GitHub App private keys had been exposed in CI logs and that the attacker tried to use them. No production code-signing or release keys were exposed, the company says.

The attacker then pushed a new tag that skipped approval because of misconfigured tag protection rules, and the pipeline deployed it to production. The malicious code added a database export, changed an API path, removed steps such as tests from the release workflow and wrote database rows as files into the bucket that stores customer file attachments. The attacker also took over a route that issued 24-hour download links signed with the service's CDN key, so the files could be pulled without direct access to the database or storage.

## What was taken

The stolen data came from the `users` and `file_references` tables in the US environment, 1Password.com. It includes customer names and email addresses, account and user IDs, SRP protocol parameters and public keys, invitation, provisioning and account recovery tokens, and internal account metadata. The file reference rows link item and vault identifiers but contain no file names or contents. The Canadian and European environments run on separate infrastructure and were not affected.

"We have concluded that encrypted vaults were not taken," the report says. 1Password also found no evidence of account takeover using the stolen data. It has not said how many customers were affected. It finished notifying them on December 1.

## Who was behind it

1Password has not attributed the attack. The Register notes that fake job interviews are a tactic associated with North Korean hackers, but stresses that this is not an attribution. The company says the attacker's speed, detailed commit messages and user agents linked to the OpenCode AI coding tool make AI assistance "plausible rather than proven." CrowdStrike is independently verifying the findings and the remediation.

## The fixes

1Password rolled back the service, suspended the compromised delivery tool, disabled the account, revoked the token and rotated internal credentials. Only approved release automation can now create release tags, every change needs pull request approval, and publishing credentials are issued per job and tied to one repository. Account verification and recovery codes changed in November from six digits to ten alphanumeric characters.

On devices, the company says it "is retiring Linux computers from its internal device fleet." Until then, Linux machines must run the full security stack to reach sensitive resources, and inbound remote connections to corporate devices, already banned by policy, are now blocked technically.

## Why it matters for your business

The chain here is common: a personal device, a developer with standing access, a long-lived token and release rules that were not enforced. Companies should check whether personal computers can reach work machines over SSH, whether developer tokens are scoped and short-lived, and whether tag protection and required reviews actually block releases. Security teams should also warn developers that "take-home tests" from unknown recruiters are a known attack route. 1Password customers should treat emails asking them to reset passwords or verify accounts as suspicious and sign in only through the app or website.

Source: [BleepingComputer](https://www.bleepingcomputer.com/news/security/1password-links-november-security-breach-to-fake-job-interview/), [The Register](https://www.theregister.com/security/2026/12/18/1password-to-ditch-corporate-linux-devices-after-bogus-job-interview-led-to-breach/5317662), [The Hacker News](https://thehackernews.com/2026/12/1password-hack-began-with-fake-job.html)
