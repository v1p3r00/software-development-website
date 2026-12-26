---
title: "Leaked Adoptium key was used to sign an altered download listing for Java 17"
description: "A marketplace entry for Temurin JDK 17 pointed to an outside server for four minutes. Release files were not changed, but the project took its API offline."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Set of rake lock picks"
coverCredit: "Photo: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-news, security, java]
date: 2026-12-26 07:22
image: /articles/temurin-17-leaked-signing-key/share.jpg
---

Attackers got hold of a signing key belonging to Eclipse Adoptium, the project behind the widely used Java distribution Temurin. On December 24 the key was used to sign a changed entry in the project's marketplace. For just over four minutes, the entry for Temurin JDK 17.0.21.1+2 for 64-bit Linux pointed to a server outside the project.

The files of Temurin itself were not altered, according to the security companies that examined the case. Adoptium confirmed the incident the same evening: "We've rotated all affected secrets and taken the Adoptium API offline as a precaution while we investigate."

## What happened

The change was made by adoptium-bot, an automated account of the project. It opened and merged the change at 15:26 UTC without human review. The same account reversed it at 15:31.

It is not known whether the marketplace ever delivered the altered entry to anyone. The file name and the SHA-256 checksum stayed the same, so a program that checks the checksum would have refused a different file from the outside server.

The key had leaked a few hours earlier. Automated jobs in the project's public repositories printed passwords and keys into logs that anyone could read, security company SafeDep found. They were written in a form that the automatic masking did not recognize. Besides the marketplace key, the targets included access data for Docker Hub, Jenkins and Artifactory.

"The forged marketplace signatures prove the signing key was obtained," StepSecurity wrote.

## What is still unclear

- How the two bot accounts were taken over.
- Whether the attackers managed to run code on the project's Jenkins build servers.
- When the download API will return. In the report of December 25 there was no date.
- Whether this was a security test. One change was labeled "authorized pentest", but nobody has confirmed that.

The marketplace key signs only the listings. Temurin releases carry a separate GPG signature. StepSecurity found no changes to release files after December 8 in the latest builds of six Java versions.

## What to do if you use Temurin

- If you downloaded the Linux version of JDK 17.0.21.1+2 through the marketplace on December 24, compare its SHA-256 checksum and GPG signature with the official release on GitHub.
- StepSecurity advises pausing installations and upgrades from packages.adoptium.net until the project confirms it has reviewed the repository.
- In GitHub Actions, setup-java downloads Temurin through the Adoptium API. Builds may fail while it is offline. In version 6, set `verify-signature: true`, because a failed check is otherwise only a warning.
- The official eclipse-temurin Docker image is built by Docker, and the last check described in the report found it unchanged.

## Why it matters for your business

Temurin ran on 35 percent of the production Java services in a June sample by the monitoring company Datadog, more than any other Java distribution. If your business software is written in Java, there is a fair chance it uses Temurin.

You do not need to replace a Java version that was installed earlier because of this incident. Ask your developers two things: whether anything was downloaded from Adoptium on December 24, and whether your builds check signatures and checksums. The case also shows why passwords and keys should be kept out of build logs, and why a bot account should not be able to approve its own changes.

Source: [The Hacker News](https://thehackernews.com/2026/12/leaked-adoptium-key-used-to-sign.html)
