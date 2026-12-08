---
title: "Formal proofs find long-standing gaps in DNSSEC"
description: "A valid signature does not always mean a trustworthy answer."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "CCTV cameras on the edge of a roof"
coverCredit: "Photo: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-news, security, research, dns]
date: 2025-12-23 08:45
---

A formal analysis of DNSSEC has found weaknesses that come from the protocol's own rules rather than from coding bugs. Help Net Security reported on 23 December 2025 on the research by Palo Alto Networks, Purdue University, the University of California, Irvine and the University of Texas at Dallas.

## A mathematical model of DNSSEC

DNSSEC adds cryptographic signatures to DNS so that resolvers can check that answers are genuine. Instead of hunting for individual bugs, the team built a mathematical model of the protocol, called DNSSECVerif, using formal verification methods common in the analysis of cryptographic protocols. The model covers resolvers, authoritative servers, caches, cryptographic checks and concurrent queries. The guiding question was: "Does DNSSEC, as written and deployed, always behave securely under all conditions?"

The researchers checked four properties: data origin authentication, data integrity, a correct chain of trust and authenticated denial of existence.

## The main flaw

The biggest problem appears in zones that mix NSEC and NSEC3, the two mechanisms DNSSEC uses to prove that a name does not exist. The standards do not forbid this mix. In such zones a resolver can accept a valid-looking NSEC3 proof while ignoring an NSEC record that contradicts it.

The team tested BIND, Unbound, PowerDNS, Knot and Technitium. All of them cached misleading NSEC3 denial records in mixed zones. None returned a wrong answer immediately, but the polluted caches could affect later queries and lead to denial of service.

## Internet-wide measurement

The researchers also studied more than 2.2 million open resolvers. Many accepted both NSEC and NSEC3 answers, and such queries produced far more SERVFAIL errors and timeouts than ordinary ones. This uses up resolver resources and can amplify attack traffic. The model also found known attacks again: zone enumeration with NSEC, algorithm downgrades and denial of service through reuse of unvalidated cache data.

## Recommendations

The authors recommend avoiding mixed NSEC and NSEC3 deployments. Standards bodies should declare the configuration unsafe and require resolvers to fail validation when they see it. They also call for formal verification earlier in protocol design.

Also reported by: https://arxiv.org/pdf/2512.11431

Source: [Help Net Security](https://www.helpnetsecurity.com/2025/12/23/dnssec-validation-risks-research/), 23 December 2025
