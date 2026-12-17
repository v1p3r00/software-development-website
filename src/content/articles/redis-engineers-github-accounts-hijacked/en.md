---
title: "Hijacked GitHub accounts of two Redis engineers reached the package signing key"
description: "An attacker pushed 26 secret-dumping workflows to nine Redis repositories on 14 December. One job could load the key that signs Redis Linux packages."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Program code on a computer monitor"
coverCredit: "Photo: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-news, security, supply-chain]
date: 2026-12-17 07:39
image: /articles/redis-engineers-github-accounts-hijacked/share.jpg
---

An attacker used the GitHub accounts of two Redis engineers on Monday, 14 December, to push secret-stealing GitHub Actions workflows into nine Redis code repositories. Two of the workflows reached the part of the build system that holds the key used to sign Redis's Linux packages. The incident was reported by the security firms StepSecurity and Aikido Security. Redis had not published a statement by Wednesday.

## 27 commits in 15 minutes

According to StepSecurity's timeline, the first account pushed 27 commits between 18:45 and 19:00 UTC. One was a harmless probe. The other 26 were workflows that read every secret their job could see. They either printed the secrets to the public build log, hex-encoded to get past GitHub's masking, or wrote them into the repository. None of them sent data to an outside server.

The affected repositories include RediSearch, RedisJSON, RedisTimeSeries, the jsonpath_rs library, redis/docs and the memtier_benchmark load-testing tool. How the attacker got into the two accounts is not public.

The second account created and deleted a branch three times in the Redis Cloud Terraform provider and pushed a tag that started the release of version 2.21.0. StepSecurity found the changes in that release routine. It is not known who pushed the tag.

## Why the signing key was exposed

The weak point was memtier_benchmark. Its 8 December release ran a signing job in a GitHub environment called "Build", which loaded the APT signing key for packages.redis.io. Debian and Ubuntu users are told to trust that key. The environment had no branch rule and no required reviewers, so a job on a throwaway branch could use it.

A copy of the key alone would not let an attacker serve fake packages, The Hacker News notes. They would also need write access to the storage behind the repository. StepSecurity found no sign of misuse and no APT index file newer than 8 December.

Aikido lists other secrets at risk: AWS keys, two GitHub App private keys, a publishing token for jsonpath_rs, and tokens for OpenAI and Claude Code. Aikido believes the workflows probably ran and the secrets were probably obtained, but it found no record of them leaving GitHub. Four earlier workflow runs were deleted. No tampered release has been found so far.

This is the third major attack on a software vendor's GitHub setup this month, after the HashiCorp incident on 5 December and the bex attack, which used a near-identical workflow template.

## Why it matters for your business

- Pause automatic upgrades and pin Redis packages, container images and the Terraform provider to versions released before 14 December. List anything installed since then.
- Pin package checksums and Docker images by digest, or install from your own mirror. A version number will not catch a file swapped under the same name.
- Watch the fingerprint of the Redis signing key (5431 8FA4 052D 1E61 A6B6 F7BB 5F43 49D6 BF53 AA0C). If it changes, verify the new key through a separate channel.
- Check your own pipelines: put publishing secrets in protected environments with branch rules and required reviewers, protect release tags, and export GitHub audit logs, which only keep Git events for about seven days.

Source: [The Hacker News](https://thehackernews.com/2026/12/two-redis-engineers-github-accounts.html), [StepSecurity](https://www.stepsecurity.io/blog/redis-ci-account-compromise-timeline)
