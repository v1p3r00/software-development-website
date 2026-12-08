---
title: "Amazon sends AI agents into penetration testing"
description: "AWS says Security Agent cuts pen tests from weeks to one or two days."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Network switches with patch cables"
coverCredit: "Photo: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-news, security, ai, cloud]
date: 2026-03-31 22:15
---

Amazon Web Services has made on-demand penetration testing in AWS Security Agent generally available. The service uses AI agents to probe applications for weaknesses, try to exploit them and report what they find. AWS announced general availability on 31 March 2026, together with the general release of AWS DevOps Agent. Both were first shown as previews at AWS re:Invent 2025.

## Testing in days instead of weeks

Traditional penetration tests are done by human specialists a few times a year, because they are expensive and slow. Between tests, new code can introduce new holes. AWS wants to close that gap with testing that runs whenever it is needed. Swami Sivasubramanian, vice president for AI at AWS, said: "AWS Security Agent compresses penetration testing timelines from 2-6 weeks to 1-2 days."

## How it works

Specialised AI agents discover, check and report vulnerabilities through multi-step attack scenarios that are tailored to each application. The agent uses targeted payloads and attack chains to see whether a weakness can really be exploited. It also reads source code, architecture diagrams and documentation to understand how several smaller problems can combine into a more serious attack path, something that classic scanners often miss.

Findings come with CVSS risk scores, severity ratings specific to the application, steps to reproduce the problem and suggestions for fixing it. The service is not limited to AWS. It can test applications on Azure, Google Cloud, other providers and on-premises systems.

## Availability and price

AWS Security Agent is available in six regions: US East (N. Virginia), US West (Oregon), Europe (Ireland), Europe (Frankfurt), Asia Pacific (Sydney) and Asia Pacific (Tokyo). New customers get a two-month free trial. AWS says autonomous testing runs "at a fraction of the cost" of manual tests but refers to its pricing page for details.

## DevOps Agent

The second agent released the same day focuses on operations. AWS DevOps Agent investigates incidents by linking telemetry, code and deployment data. It connects to observability tools, runbooks, code repositories and CI/CD pipelines, proposes mitigation plans and builds maps of how application components depend on each other. It also works across AWS, other clouds and on-premises systems.

## Why it matters

Security teams rarely have enough people to test every release. Automated testing that finds and confirms real attack paths could help them keep up.
Also reported by: [AWS What's New](https://aws.amazon.com/about-aws/whats-new/2026/03/aws-security-agent-ondemand-penetration)

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/03/31/aws-security-agent-penetration-testing/), 31 March 2026
