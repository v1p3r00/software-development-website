---
title: "HashiCorp pauses releases after hijacked GitHub bots stole signing keys"
description: "Two compromised bot accounts pushed secret-stealing code to 12 HashiCorp repositories. Release keys and tokens for Terraform and Vault were exposed."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Teams at a capture-the-flag hacking contest at DEF CON"
coverCredit: "Photo: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-news, security, devops, cloud]
date: 2026-12-09 07:47
---

HashiCorp has restricted new software releases and told users to pause automated upgrades after attackers hijacked two of its GitHub bot accounts and used them to steal credentials from its build pipelines. According to security firm Aikido, the attack took place on 5 December and exposed production release-signing keys, cloud tokens and publishing credentials used for Terraform, Vault and other widely used infrastructure tools.

The two accounts, named `hc-github-team-secure-vault-core` and `hashibot-web`, pushed branches to 12 HashiCorp repositories. The branches contained GitHub Actions workflows and Go tests written to pull secrets out of the CI/CD environment. The attacker created temporary branches, opened pull requests so that the code would run in test jobs, then deleted most of the branches and closed the pull requests shortly afterwards.

## What was taken

BleepingComputer, citing Aikido, named six of the affected repositories: Vault, Packer, the Terraform providers for AWS, Google Cloud and Azure, and HashiCorp's developer portal. The other six were not listed.

The exposed credentials reportedly include production and staging release keys, signing service credentials, an Artifactory token, a Terraform Registry synchronisation token, several GitHub tokens and a Vercel API token. The Vercel token matters because it could be used to change download links and install instructions on HashiCorp's developer website.

The payloads sent secrets to external servers and webhooks. They also printed secrets into public job logs, encoded in Base64 or hexadecimal so that GitHub's automatic secret masking would not hide them.

Aikido said it found no malicious code on default branches, release branches, published releases or the production developer site. The bigger worry is what comes next. With release-signing material in an attacker's hands, a future build carrying a valid HashiCorp signature cannot automatically be trusted until the keys are rotated.

## HashiCorp's response

TechTarget reported on 8 December that HashiCorp had published an advisory, HCSEC-2026-64, and had restricted new releases while it investigates suspicious activity in its continuous integration systems. Neither HashiCorp nor its owner IBM had answered press questions at the time of the reports, and there was no public confirmation that the exposed keys had been rotated.

Aikido's Oliver Smith told TechTarget that users should hold off on new releases of the affected projects "until HashiCorp confirms that exposed credentials have been rotated."

IBM bought HashiCorp in February 2025 for 6.4 billion dollars. HashiCorp says it has more than 4,800 customers, including 85% of Fortune 500 companies, so a signing compromise reaches deep into cloud infrastructure.

## Why it matters for your business

Terraform providers and Vault sit at the centre of many companies' cloud setups. Security researchers recommend three steps for now:

- Pin current versions and switch off automatic upgrades for HashiCorp tools and providers.
- Keep and commit Terraform dependency lock files so that builds cannot silently pull a new provider.
- Review logs for unusual activity and wait for HashiCorp to confirm key rotation before installing new releases.

The incident also shows how bot accounts with write access to many repositories can become a single point of failure in a CI/CD setup. Teams that run similar automation should check what their own bots can push and which secrets their test jobs can read.

Source: [BleepingComputer](https://bleepingcomputer.com/news/security/hashicorp-github-breach-exposes-keys-used-to-publish-software), [TechTarget](https://www.techtarget.com/news/hashicorp-tells-users-to-pause-upgrades-after-signing-keys-stolen/876773/), [Aikido](https://aikido.dev/blog/stolen-hashicorp-release-keys-users-at-risk)
