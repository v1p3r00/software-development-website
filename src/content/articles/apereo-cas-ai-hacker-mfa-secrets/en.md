---
title: "AI-guided attacker breached Apereo CAS login servers and stole about 9,000 MFA secrets, CrowdStrike says"
description: "CrowdStrike says one attacker used an LLM agent to break into three companies via Apereo CAS in October, taking TOTP seeds and signing keys."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Set of rake lock picks"
coverCredit: "Photo: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-news, security, ai]
date: 2026-12-08 07:31
---

A single attacker working with an AI agent broke into the single sign-on servers of three companies in five days in October and stole about 9,000 multi-factor authentication secrets along with the keys that sign user logins, CrowdStrike said on Monday, December 7. The intrusions targeted Apereo CAS, an open-source authentication server used by universities and businesses, and ran from October 4 to 9, 2026.

The victims were a US logistics company, a multinational insurance company and a US insurance company. CrowdStrike's Counter Adversary Operations team described the activity as a "human guided agentic attack" and wrote: "Three intrusions. Five days. Each faster and more technically complex than the last."

## How the attacker got in

CrowdStrike did not directly observe the first exploitation, but the evidence points to a Spring Expression Language (SpEL) injection flaw in Apereo CAS. According to The Hacker News, the bug allows unauthenticated command execution by sending a crafted theme header to the public login endpoint. CrowdStrike did see the attacker re-exploit one CAS instance through the same flaw.

The bug was patched in September 2026 and has no CVE identifier. Rescana reports that Apereo lists CAS 7.3.x as affected and that the fix, CAS 7.3.8.3, was published on September 8. In a community blog post at the time, Apereo's maintainers warned that the issue "is not tied or connected to a specific feature or extension" and that "You are affected if you simply run CAS."

Every attacker command ran as a child process of the Java CAS process, according to the report.

## What was stolen

The second intrusion, at the multinational insurer, was the most damaging. The attacker pulled about 9,000 TOTP seeds from an Oracle database used for MFA, plus Kerberos keytabs, SAML signing keys and OAuth/JWT signing material. CrowdStrike called these "all materials needed to forge authentication tokens and bypass MFA across every system that CAS federates."

At the logistics company, the attacker dumped the LDAP directory, overwrote four account passwords and generated SSO tickets for six downstream applications, Rescana reports. At the US insurer, which ran a three-node load-balanced CAS cluster, the attacker moved into Active Directory, Kerberoasted six service accounts, extracted a LAPS password and took a wildcard TLS private key.

Other activity included a reverse shell, a custom Java credential-harvesting toolkit, an SSH key named "root@blackfyre" planted in authorized_keys, a reverse tunnel and later cleanup. An attempt at Linux privilege escalation and container escape using CVE-2026-52910 failed.

## The AI angle

CrowdStrike assesses with moderate confidence that a custom or fine-tuned model with cyber capabilities generated most of the commands. Pauses of 8 to 21 minutes between bursts of activity pointed to a human steering the agent. In the third intrusion, the attacker reverse-engineered a proprietary encryption class in about six minutes using only tools already on the host.

The researchers suspect a skill harness that learned from one intrusion to the next. Based on command complexity and the absence of refusals, they named an uncensored MiMo-V2.6-Flash variant or Zhipu AI's GLM-5.3 as possible models, though they say a mainstream frontier model cannot be ruled out.

"The threat actor adapted to each environment in real time and executed at machine speed," CrowdStrike wrote. "The skill barrier for this class of attack has effectively collapsed."

The activity is not tied to any known group. Some language artifacts suggest a Turkish-speaking operator, but the timing of the activity fell outside Turkish business hours, according to The Hacker News.

## Why it matters for your business

An SSO server holds the keys to every application behind it. Stealing TOTP seeds and signing keys lets an attacker mint valid logins and pass MFA checks without touching users' phones, so patching alone does not undo a breach.

CrowdStrike and other analysts recommend:

- Upgrade Apereo CAS to 7.3.8.3 or later. Apereo released further fixes on December 4 in versions 7.3.9 and 8.0.5, and the 7.3.x branch reaches end of life on December 31, 2026.
- Treat internet-facing CAS servers that ran unpatched 7.3.x as possibly compromised and investigate them.
- Restrict outbound traffic from CAS servers with egress allowlists and alert on unexpected child processes of the Java CAS process.
- Remove JShell and Python from CAS hosts where not needed.
- If compromise is suspected, rotate signing keys, Kerberos keytabs and stored credentials, and re-enroll users for TOTP.

Source: [The Hacker News](https://thehackernews.com/2026/12/ai-assisted-hacker-breaches-apereo-cas.html), [CrowdStrike](https://www.crowdstrike.com/en-us/blog/crowdstrike-observed-llm-assisted-campaign-against-apereo-cas/), [Rescana](https://rescana.com/post/apereo-cas-flaw-exploited-to-steal-sso-signing-keys-patch-and-rotate-now), [Cybersecurity News Report](https://cybersecuritynewsreport.com/2026-12-07-apereo-cas-ai-guided-intrusions-what-to-hunt-for.html)
