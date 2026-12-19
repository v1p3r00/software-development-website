---
title: "Survey: 94% of IT leaders see PostgreSQL as strategic, but skills gaps slow the move away from Oracle"
description: "A Censuswide survey of 300 IT leaders for Spinnaker Support finds strong PostgreSQL interest. 23% name missing expertise and 14% Oracle compatibility as barriers."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Cables at the back of a server"
coverCredit: "Photo: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-news, databases, postgresql, oracle]
date: 2026-12-19 07:15
image: /articles/oracle-to-postgresql-survey/share.jpg
---

Large enterprises are increasingly treating PostgreSQL as a serious alternative to Oracle Database, but a shortage of in-house skills and application compatibility problems are holding back migrations. That is the picture from a survey commissioned by third-party support vendor Spinnaker Support and carried out by research firm Censuswide, published in mid-December 2026 and reported by The Register on December 18.

## Who was asked

Censuswide polled 300 IT leaders at companies with more than 1,000 employees, mainly in North America, EMEA and the Asia-Pacific region. All respondents either use or are evaluating PostgreSQL or Oracle. Spinnaker Support sells support and migration services for both databases, which is worth keeping in mind when reading the results.

## Strong interest on paper

The headline figure is that 94% of respondents describe PostgreSQL as strategically important to their database plans. More than half, 55%, call it very important to their database roadmap over the next two to three years.

Interest is turning into plans for some. 30% are actively planning to introduce PostgreSQL, while another 17% are evaluating it without firm plans. Among those who already use or evaluate the open-source database, 72% expect it to support mission-critical or business-critical workloads, and 39% already run it in production for business-critical systems.

Financial services stands out. In that sector, 53% of those using or evaluating PostgreSQL already rely on it for business-critical systems.

## What gets in the way

The obstacles are practical rather than technical doubts about PostgreSQL itself. The most common one, named by 23% of respondents as their greatest challenge, is a lack of internal expertise. 19% say the database's performance or high availability is not yet proven for their specific workloads. 14% cite compatibility with existing Oracle applications as a barrier.

Martin Biggs, vice president and general manager of the PostgreSQL business at Spinnaker Support, told The Register that Oracle customers mostly look at PostgreSQL for bespoke enterprise applications, and that their main motive is avoiding vendor lock-in. He also pointed to a structural problem: many of these workloads still run on premises, or were moved unchanged onto Amazon EC2 virtual machines. Moving such systems to open source is not a natural step, according to Biggs, because they do not map easily onto managed services such as Amazon Aurora or Google's managed database offerings.

Biggs added that enterprises want control over their IT, with growing attention to where data is located, how it is operated and questions of sovereignty.

## Context

PostgreSQL has moved into the mainstream over the past decade, with Microsoft, AWS, Google, Snowflake and Databricks all offering or building on it. The difficulty, as The Register notes, is that many custom business systems were written for proprietary databases such as Oracle Database, IBM Db2 or Microsoft SQL Server. Replacing the database often means adapting the application too, including stored procedures, data types and vendor-specific SQL.

The Register's conclusion is that PostgreSQL is clearly on enterprise roadmaps, but moving established applications will take more than confidence in the database.

## Why it matters for your business

For companies running Oracle, the survey confirms that a move to PostgreSQL is now a mainstream option rather than an experiment. The bottleneck is people and code, not the database engine. Before committing, it makes sense to inventory Oracle-specific features in your applications, estimate the rewriting effort, and check whether your team or a partner has PostgreSQL operations experience, especially for high availability. Firms in regulated sectors can take note that financial services firms in the sample are already running PostgreSQL in critical systems. Licensing savings are the usual starting point, but data sovereignty and less dependence on a single vendor are becoming equally strong arguments.

Source: [The Register](https://www.theregister.com/databases/2026/12/18/enterprises-eye-postgresql-escape-route-from-oracle/5317213), [Spinnaker Support press release](https://www.thailand-business-news.com/pr-news/new-survey-shows-94-of-it-leaders-call-postgresql-strategic-with-expertise-and-support-key-to-enterprise-scale)
