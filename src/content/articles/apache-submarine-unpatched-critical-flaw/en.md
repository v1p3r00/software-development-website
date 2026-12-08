---
title: "Apache warns of critical 9.8 flaw in retired Submarine ML platform, no patch coming"
description: "CVE-2026-129817 lets attackers bypass API authorization in every version of Apache Submarine. The project is in the Attic, so no fix is planned."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Network switches with patch cables"
coverCredit: "Photo: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-news, security, open-source, machine-learning]
date: 2026-12-08 07:06
---

The Apache Software Foundation has warned users of Apache Submarine about a critical authentication flaw that affects every version of the machine learning platform and will never be patched. The bug, tracked as CVE-2026-129817, carries a CVSS score of 9.8. The CVE record was published on November 27, 2026, and The Hacker News reported on the warning on December 7.

Apache's advice is blunt: because the project is retired, the maintainers "do not plan to release a version that fixes this issue." Users should restrict access or move to another platform.

## What Submarine is

Apache Submarine is an end-to-end machine learning platform for developing, training, managing and deploying ML workloads on Kubernetes and Apache Hadoop YARN. It supported frameworks such as TensorFlow, PyTorch and MXNet.

The project was retired and moved to the Apache Attic in July 2024, according to The Hacker News. The Attic is where the foundation places projects that no longer have an active community. The code stays available, but nobody maintains it.

## The vulnerability

The flaw is classified as improper authentication (CWE-287). The advisory summary says that "Authorization rules on the API can be bypassed," which lets an attacker carry out operations they should not be allowed to perform.

The CVSS 3.1 vector, supplied through CISA's Vulnrichment programme, describes an attack over the network with low complexity that needs no privileges and no user interaction, with high impact on confidentiality, integrity and availability. OpenCVE lists the affected package as org.apache.submarine:server-core on Maven, from the first release onwards. The CVE record is marked "unsupported when assigned," a label used for products that are no longer maintained.

The issue was found by security researcher Gjoko Krstic, whom Apache credited. The advisory was posted to the Apache mailing list and to the oss-security list on November 27. SecurityOnline reported no confirmed exploitation as of its last check.

## What Apache recommends

With no fix on the way, The Hacker News reports that Apache recommends:

- Restricting publicly accessible Submarine instances to trusted users.
- Auditing API logs for suspicious activity.
- Considering alternatives such as Kubeflow, MLflow, Ray or KServe.

## A busy week for Apache flaws

The Submarine warning landed alongside several other critical Apache issues covered by The Hacker News. A race condition in the mod_http2 module of Apache HTTP Server, CVE-2026-119618, also rated 9.8, can allow unauthenticated remote code execution on servers with HTTP/2 turned on. Fixes for that bug are available. Two other 9.8-rated flaws, CVE-2026-90436 in Apache Axis and CVE-2026-129448 in Apache Roller, are under active exploitation, according to the report.

## Why it matters for your business

Abandoned open-source software tends to linger in data science environments. An ML platform set up for a pilot project can keep running on a Kubernetes cluster long after the team moved on, often with access to training data, model files and cloud credentials.

Practical steps:

- Search your clusters and Hadoop environments for Submarine server components. Container images and Helm charts are the usual places it hides.
- If you find it and still need it, take it off the public internet and limit API access to a small, trusted network.
- Review API logs for unexpected calls, since an authorization bypass leaves no failed login trail.
- Plan a migration to a maintained platform. Kubeflow, MLflow, Ray and KServe are the options Apache itself points to.
- Treat projects in the Apache Attic as end of life in your software inventory, so that the next unpatched flaw does not come as a surprise.

Source: [The Hacker News](https://thehackernews.com/2026/12/apache-warns-of-critical-98-rated.html), [OpenCVE](https://app.opencve.io/cve/CVE-2026-129817), [SecurityOnline](https://securityonline.info/cve-watchtower/cve-2026-129817/)
