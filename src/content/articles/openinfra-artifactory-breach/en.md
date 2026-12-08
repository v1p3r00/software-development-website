---
title: "OpenInfra Europe's Artifactory server was breached"
description: "Packages downloaded from it between 28 August and 15 September 2026 may be tainted."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Network cables plugged into a switch"
coverCredit: "Photo: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-news, security, open-source, malware]
date: 2026-09-30 14:15
---

OpenInfra Europe has disclosed that attackers broke into its self-hosted JFrog Artifactory server at artifactory.nordix.org. Anyone who downloaded or installed artifacts from it between 28 August and 15 September 2026 should treat them as potentially compromised. Help Net Security reported the notice on 30 September 2026.

## What happened

OpenInfra Europe is the regional hub of the OpenInfra Foundation, which is part of the Linux Foundation and is best known for OpenStack. Its Artifactory instance ran a vulnerable version of the software. The attackers used CVE-2026-82329, an authentication bypass that lets an unauthenticated attacker gain administrator rights. With that level of access an attacker can tamper with deployments, artifacts, credentials and integrations.

According to OpenInfra, the compromise took place on 31 August and was discovered on 15 September, "after a legitimate user was denied access." The server was isolated and an investigation started. At the time of the report, the full scope and impact were still unknown, and the notice did not name specific packages or projects.

## A known, exploited flaw

CVE-2026-82329 was publicly disclosed on 28 August 2026. Security firms Fastly and Wiz saw exploitation in the wild from 31 August, and CISA added the flaw to its Known Exploited Vulnerabilities catalogue on 2 September. The [Cloud Security Alliance](https://labs.cloudsecurityalliance.org/research/csa-research-note-jfrog-artifactory-exploitation-20260918-cs/) described how attackers chained it with other Artifactory flaws to take over servers. JFrog has published an advisory and fixed versions.

The OpenInfra case shows how quickly such bugs are used. The server was breached three days after the flaw became public, which left little time for patching.

## What users should do

OpenInfra's notice says users of the affected artifacts "should immediately stop using them, remove them from their pipelines, and treat these packages as potentially compromised." Teams that pulled builds from artifactory.nordix.org in the affected window should rebuild from verified sources, rotate any credentials that may have passed through the server and check their pipelines for unexpected changes.

## Why it matters

Artifact repositories sit at the centre of software supply chains. A tampered package in one of them can spread to every system that installs it. Open-source foundations often run such infrastructure with small teams, which makes fast patching of public-facing services harder but no less important.

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/09/30/openinfra-jfrog-artifactory-instance-compromised/), 30 September 2026
