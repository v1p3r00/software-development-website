---
title: "DNSSEC flaw let attackers forge answers that BIND, Knot and PowerDNS marked as verified"
description: "Researchers found a gap between DNSSEC standards that let four major DNS resolvers be fooled. Fixes have been out since July 22, but some systems lag."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Network cables plugged into a switch"
coverCredit: "Photo: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-news, security, dns]
date: 2026-12-24 07:29
image: /articles/dnssec-resolver-forged-answers/share.jpg
---

A gap in the DNSSEC standards allowed attackers to make widely used DNS resolvers return forged addresses and mark them as verified. Palo Alto Networks' Unit 42 published the details on December 22, together with researchers from Purdue University, the University of Texas at Dallas and the University of California, Irvine. BIND, Knot Resolver, PowerDNS Recursor and Unbound were affected. All four projects released fixes on July 22, so the main question now is who has installed them.

## What went wrong

DNS translates domain names into IP addresses. DNSSEC adds digital signatures so that a resolver can check whether an answer is genuine. When the check succeeds, the resolver sets a flag called AD, short for Authenticated Data.

The attack needs only a DNSSEC-signed domain that belongs to the attacker. There is no need to intercept traffic, steal keys or find a badly configured server. A signature from the attacker's own zone could pass the checks as if it covered a wildcard in the parent zone, one level up.

The second ingredient is a feature that reuses cached proofs that a name does not exist. It saves queries, and all four products enable it by default. In the researchers' example, two queries prepare the cache. The third returns an address chosen by the attacker for a name that does not exist in the parent zone, without the resolver asking any other server.

## The limits of the attack

The demonstrated method works only against parent zones that prove nonexistence with records of the NSEC type. The newer NSEC3 type is outside the attack path. In a survey on September 9, 51 of 1,438 top-level domains returned the proof the attack needs, while 1,309, or 91%, used NSEC3.

A scan on May 1, before the fixes, covered 62,618 open resolvers that validate DNSSEC. It found 3,742 of them, about 6%, using the caching feature. The researchers did not test whether those servers could actually be poisoned.

Unbound held up better than the others. It stopped the basic attack with an error, although one variant still produced a forged answer without the AD flag. Technitium and Hickory DNS returned no forged answers.

ISC, which develops BIND, said in July that it knew of no active exploits. The Hacker News reports no attacks either.

## Fixed versions

- BIND 9: 9.20.26, 9.21.24 and 9.20.26-S1 (CVE-2026-11721). Versions 9.18.0 to 9.18.50 are also affected, and no fixed release is named for that branch.
- Unbound: 1.25.2 (CVE-2026-44690).
- PowerDNS Recursor: 5.2.12, 5.3.9 and 5.4.4 (CVE-2026-52688).
- Knot Resolver: 5.7.7 and 6.4.1. This fix has no CVE number, so alerts that rely on CVE lists will miss it.

ISC and PowerDNS both rate the flaw 7.5 out of 10. ISC knows of no workaround.

## The standard itself may change

The team found the problem by building a formal model of the DNSSEC documents. Its proposed correction would limit a signature to names inside the zone that signed it. The draft is still an individual submission at the IETF, the body that maintains internet standards.

The same analysis turned up two further flaws that can make existing names look nonexistent. According to Unit 42, maintainers described these as design trade-offs or pointed to existing documentation.

## Why it matters for your business

If you run your own resolver, check its version today. Do not rely on the distribution having handled it. The Hacker News notes that Debian 12 still lists its Unbound and PowerDNS Recursor packages as vulnerable, and that Debian no longer updates the latter. Debian 13 has fixed packages for both.

Keep DNSSEC validation switched on, as the researchers advise. If you use Knot Resolver, compare the version number by hand. If your provider runs DNS for you, ask which resolver it uses and when it was last updated.

Sources: [The Hacker News](https://thehackernews.com/2026/12/dnssec-flaw-let-attackers-trick-major.html), [Unit 42](https://unit42.paloaltonetworks.com/dnssec-insights-acm-ccs-2026/)
