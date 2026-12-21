---
title: "Microsoft: its own security scan set off the December 13 Azure Storage outage"
description: "A preliminary review says an internal scan hit a dormant Host Agent bug, knocking out storage servers in several regions and 26 Azure services."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Aisle between server racks in a data center"
coverCredit: "Photo: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [it-news, cloud, microsoft]
date: 2026-12-21 07:47
image: /articles/microsoft-security-scan-azure-outage/share.jpg
---

Microsoft says an internal security scan triggered the major Azure outage that hit customers in several cloud regions on Sunday, December 13, and lasted into Monday, December 14. In a preliminary post-incident review published on Wednesday, December 16, the company said the scan exposed a dormant bug in the Host Agent, the software that monitors and manages the health of Azure Storage servers. Microsoft found no evidence of malicious activity or unauthorized access.

## What went wrong

According to the review, as reported by SecurityWeek and GeekWire, the Host Agent shut down unexpectedly on some storage servers when the scan ran. Those servers stopped handling customer data requests. Azure then took them offline automatically, a safety feature meant to protect customer data until each server can be verified as healthy.

The scan itself ended about one hour into the incident. Most of the disruption that followed came from the time needed to bring the servers back. The Host Agent on each affected machine had to be reset before the server could return to service. Microsoft tested a new recovery procedure on a small number of servers and then rolled it out in batches. Problems with tools and permissions slowed down the automation, GeekWire reported.

"Scaling recovery took longer than we would like," Microsoft wrote in the review.

## Timeline and impact

GeekWire's account of the review gives the recovery steps in Pacific time. By 3:46 p.m. on Sunday about one third of the affected servers were back. By 8:30 p.m. more than 99.9% of affected data was accessible again, roughly 11 hours after the problems began. The remaining storage was restored at 3:55 a.m. on Monday, and all customer impact ended after about 18.5 hours.

The outage reached 26 Azure services that depend on storage, including Key Vault, Azure Kubernetes Service, Azure DevOps, virtual machines and databases. Customers saw failed storage operations, slow performance and availability problems. GeekWire reported disruption to flights, school software and business apps, and cited India's Ministry of Civil Aviation as saying that the airline IndiGo canceled 287 flights on Monday. Microsoft has not said how many customers were affected.

The company stressed that data was never at risk of loss. "Customer data durability was not at risk. The incident affected access to data," Microsoft said in the preliminary report.

## What Microsoft is changing

New security scans, including future runs of the scan that caused this incident, will now go through Azure's staged change process. They will start with a limited scope and widen gradually, the same way software updates are rolled out. A permanent fix for the Host Agent bug is expected to finish deploying in April 2027. Microsoft also says it has improved its tools for recovering from broad failures, and that security scanning continues as normal.

A final review will follow an internal retrospective, which usually takes about two weeks. GeekWire noted that the review does not say whether the scan used AI, and that it had asked Microsoft for details.

This was the second large Microsoft cloud incident in about a month. A global Microsoft 365 outage hit on November 12. Microsoft initially ruled out a cyberattack in that case, but later found a phishing campaign that exploited the disruption, SecurityWeek recalled.

## Why it matters for your business

The incident shows that an outage can start inside the provider's own safety tooling, and that recovery time, more than the initial fault, decides how long customers stay down. Companies running critical workloads on Azure should check which of their services depend on Azure Storage, including indirect dependencies such as Key Vault, and whether their failover plans cover a problem that spans several regions at once. It is also worth reviewing the service level credits in your contract and keeping the tracking ID of the incident, YG6T-SK8, for any claim.

Source: [SecurityWeek](https://www.securityweek.com/microsoft-security-scan-triggered-major-azure-outage/), [GeekWire](https://geekwire.com/2026/microsoft-says-its-own-security-scan-set-off-sundays-azure-storage-outage)
