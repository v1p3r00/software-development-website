---
title: "Uber tests 500 services for data center failure with live traffic, 2,000 times a month"
description: "The Muttloader platform reproduces the load of a regional failover on real requests. In late 2025 it found 39 critical services short of capacity."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Aisle between server racks in a data center"
coverCredit: "Photo: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [it-news, cloud, devops]
date: 2026-12-30 07:32
image: /articles/uber-failover-testing/share.jpg
---

Uber has described how it continuously checks whether its services would survive the loss of a whole data center region. The tests use real customer traffic and run without constant human supervision. InfoQ summarized the company's engineering post on December 28, 2026.

Moving traffic to another region when one fails is called failover. It only works if the remaining region can carry the additional load.

## The outage behind the project

In October 2020 a database cluster that tracked Uber Eats deliveries failed in one region. Engineers sent the traffic to another region, but the infrastructure there could not cope with the demand. The rescue caused a second outage, and about half of delivery orders had no courier assigned for hours.

Uber was already running company-wide emergency drills. They were expensive to organize and risky, could not always take place at peak times, and a single undersized service could block them. Test environments did not help enough either, because they could not imitate real traffic across thousands of changing services.

## How Muttloader works

The internal platform is named Muttloader. It does not switch off a region. It sends the live requests of one service to fewer healthy copies of that service, so each copy gets the load it would face in a real failover.

- **Check before the start.** The system looks at capacity, how stable the traffic is, and whether the service scales predictably.
- **Gradual increase.** A controller raises the load toward a target, usually a set level of processor use, and holds it there for a chosen time.
- **Constant monitoring.** Hundreds of signals are watched, including memory use, response times and waiting requests.
- **Automatic stop.** If the service gets worse in an unexpected way, the test ends.

Muttloader has its own safeguards as well. New versions are rolled out in stages, and the system detects traffic shifts that did not expire when they should have.

## Results, according to Uber

The company reports tens of thousands of tests over five years. The current pace is about 2,000 a month on nearly 500 services.

In late 2025 the tests found 39 critical services that could not have handled the expected failover load in the busy holiday period. Teams fixed them in advance. During a major outage in 2026, services covered by Muttloader had no capacity overload, Uber says.

The measurements also show where there is too much spare capacity. Uber says it has returned more than 125,000 processor cores since 2025 and attributes savings of tens of millions of dollars to this and related optimizations.

## Limits

The method suits stateless services, where any copy can answer any request. Systems that store data cannot always move traffic between copies in the same way. Noisy alerts, different hardware and dependencies between services also make testing harder.

## Why it matters for your business

You do not need Uber's size to use the lesson. A backup that has never carried real load is only an assumption.

- List what must keep working if your main server or cloud region fails.
- Test the switch at a quiet, announced time, with a clear rule for when to stop.
- Check that the backup can carry peak load, not only the average.
- Repeat the test after larger changes and before your busiest season.

Source: [InfoQ](https://www.infoq.com/news/2026/12/uber-failover-testing/)
