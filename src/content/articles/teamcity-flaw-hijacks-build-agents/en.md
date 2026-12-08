---
title: "JetBrains TeamCity flaw exploited one day after disclosure"
description: "CVE-2026-136858 lets attackers pose as a build agent and intercept the builds assigned to it."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Network switches with patch cables"
coverCredit: "Photo: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-news, security, devops]
date: 2026-12-04 16:45
---

Attackers began exploiting a critical authentication bypass in JetBrains TeamCity about one day after the company disclosed it. The flaw, CVE-2026-136858 with a CVSS score of 9.1, lets an unauthenticated attacker pose as a build agent and take over its builds. Ionut Arghire reported the attacks for SecurityWeek on 4 December 2026.

## What the flaw allows

TeamCity is a continuous integration server: it hands build jobs to build agents, which compile code, run tests and produce artifacts. According to JetBrains, an attacker can exploit the flaw over HTTP or HTTPS without logging in. By impersonating an existing build agent, the attacker can intercept that agent's builds, read the secrets passed to them, and change build results and artifacts.

That last point matters most for supply chains. A modified artifact can lead to code execution in later builds that use it, and possibly in software shipped to customers.

## Affected versions and fixes

JetBrains says all TeamCity On-Premises versions are affected. TeamCity Cloud was updated automatically. The fixed releases are 2026.1.7, 2026.2.3 and 2026.3. For servers that cannot be updated right away, JetBrains offers a security patch plugin for TeamCity 2021.2 and later that does not need a server restart.

JetBrains disclosed the flaw on 2 December and said at the time that it knew of no attacks. It published indicators of compromise and advised restricting requests to `/app/agents` and its subpaths to trusted IP addresses.

## Exploited within a day

Security company watchTowr saw exploitation roughly a day after the disclosure. Jake Knott, head of threat intelligence at watchTowr, told SecurityWeek that the flaw "was reverse engineered, reproduced, and exploited in the wild against the WatchTowr Attacker Eye honeypot network."

The attackers tried to guess build agent ID numbers, which they need to exploit the flaw. SecurityWeek notes that this is easy if agents use common numbering.

TeamCity flaws have been used in serious attacks before. That makes fast patching, or at least the IP restriction, the main advice for administrators. Teams should also check for the published indicators and treat recent artifacts and the secrets used in builds as possibly exposed.

Also reported by [The Hacker News](https://thehackernews.com/2026/12/critical-jetbrains-teamcity-flaw-lets.html).

Source: [SecurityWeek](https://www.securityweek.com/jetbrains-teamcity-vulnerability-exploited-one-day-after-disclosure/), 4 December 2026
