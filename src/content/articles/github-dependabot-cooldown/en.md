---
title: "GitHub Dependabot can now wait before updating packages"
description: "The cooldown gives time to catch malicious releases like the 2025 npm attack on chalk and debug."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Work tables in the contest area of a hacker conference"
coverCredit: "Photo: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-news, security, dev, open-source]
date: 2026-07-27 07:15
---

GitHub's Dependabot now waits at least three days after a package release before it opens a pull request for a version update. Help Net Security covered the change on 27 July 2026. GitHub introduced the default cooldown in its changelog on 14 July 2026 as a defence against supply chain attacks, in which attackers publish poisoned versions of popular packages.

## What changed

Dependabot is GitHub's built-in tool that keeps a project's dependencies up to date by opening pull requests when new versions are released. Until now, it could open such a pull request within minutes of a release. With the new default, a release has to be at least three days old before Dependabot suggests it as a routine version update.

Projects can change the window with the cooldown option in their dependabot.yml file. They can make it longer or shorter and can set different delays for trusted internal packages and for public registries.

Security updates are not affected. When a security advisory is published, Dependabot still opens the fix immediately.

## Why three days

The idea is that malicious releases are usually caught quickly. In September 2025, an attacker phished an npm maintainer and published poisoned versions of chalk, debug and about a dozen other widely used packages. Those versions were live for about two hours before they were removed. According to Help Net Security, a review of 21 supply chain incidents found that malicious versions were usually detected within hours. A short delay means that most projects never install them at all.

The scale of the problem is large. GitHub's Advisory Database logged more than 6,500 npm malware advisories in the year ending May 2026.

## Limits

GitHub itself is clear that a cooldown is not a complete defence. "It does little against attacks that play a longer game, including backdoors planted in releases and left dormant," said Carlin Cherry, a product manager at GitHub. An attacker who is patient, or who compromises a project for a long time, can wait out any delay.

Help Net Security lists other measures that should go together with the cooldown:

- Use lockfiles, so that builds install exactly the versions that were reviewed.
- Disable package install scripts in CI, a common way for malicious packages to run code.
- Limit the permissions of build tokens to what each job needs.
- Review dependency updates before merging, instead of merging them automatically.

## What it means for developers

For most projects, the change means slightly slower routine updates and somewhat more safety without extra work. Teams that depend on getting new versions quickly, for example from their own internal packages, should set a shorter cooldown for those packages in dependabot.yml.

Also reported by [GitHub Changelog](https://github.blog/changelog/2026-07-14-dependabot-version-updates-introduce-default-package-cooldown/).

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/07/27/github-dependabot-cooldown/), 27 July 2026
