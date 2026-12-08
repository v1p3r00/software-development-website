---
title: "Docusign moved its 300 TB eSignature database to Azure after hardware lead times made on-premises growth impractical"
description: "A Docusign engineer says server lead times of months and year-ahead capacity forecasts pushed the e-signature company to shard its core database in Azure."
cover: "/images/library/lib-ai-datacenter-2/cover.webp"
coverAlt: "Rows of servers in a university data center"
coverCredit: "Photo: Christopher Bowns / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Virginia_Tech_-_data_center.jpg"
tags: [it-news, cloud, hardware-shortage]
date: 2026-12-08 07:37
---

Docusign has moved the core database behind its eSignature service, which had grown to more than 300 TB, from its own data centres to Microsoft Azure, partly because it could no longer get server hardware fast enough to grow on-premises. The details come from a blog series by Josh Meier, a Senior Principal Engineer at Docusign, and were reported by Tom's Hardware on December 7, 2026, citing coverage by The Register.

"Our eSignature database had grown to more than 300TB across five sites, and adding hardware had stopped helping," Meier wrote in the first part of the series.

## The database that stopped scaling

At the centre of Docusign eSignature sat DSDB, a Microsoft SQL Server database. According to Meier, the limit was the database engine itself, not disk space, processors or memory. Tom's Hardware sums it up: throwing more cores at the problem made matters worse.

The engineering team decided to break DSDB apart and spread its highest-volume data across many smaller databases, a technique called sharding. Some domains, such as blob metadata and templates, were moved into databases of their own. Envelopes, the core record of a document sent for signature, were split across a new set of databases called EVDB, with each envelope's ID carrying the number of the shard it lives on.

## Why hardware decided the question

Sharding needs a steady supply of new servers. Each shard is an independent database on its own machine, and adding one in a company data centre means rack space, power, networking and new hardware.

Meier wrote that on-premises lead times were measured in months and that capacity forecasts had to be locked in about a year ahead. Tom's Hardware adds that supply conditions made those lead times longer and less predictable, so Docusign dropped its plans to expand its own servers.

"In our own data centers, a new shard is a purchase order," Meier wrote. In Azure, by contrast, "standing up a new shard is a deployment," he said, according to Tom's Hardware, so capacity can follow actual load instead of a forecast made a year earlier.

## Data residency was the other driver

The move also helps with customer demands to keep data in specific countries. "Cloud regions make in-country presence a project measured in months instead of years," Meier wrote.

The five sites were migrated over a period of months, with a target of less than 15 minutes of planned interruption for each cutover, according to the blog. Docusign has not published the exact migration dates in that post.

## A sign of a tight market

Docusign's decision lands in a difficult market for anyone buying servers. Tom's Hardware notes that memory prices have reportedly risen 500 percent in 12 months and that AI server makers have raised prices by up to 45 percent, as demand from AI data centres absorbs components.

The trade-off is dependence on a single cloud provider. Tom's Hardware points out that Azure outages can hit many customers at once, and Docusign is now exposed to them too.

## Why it matters for your business

If a company the size of Docusign cannot get servers on time, smaller firms planning hardware refreshes should expect the same problem.

- Check lead times and prices for servers, memory and storage now, before budgets for next year are fixed.
- For workloads that grow unpredictably, compare the cost of cloud capacity with the cost of buying hardware a year in advance, including the risk of guessing wrong.
- Look at the database design before adding hardware. Docusign's experience shows that bigger machines do not fix a database that has hit its engine limits.
- Plan for the cloud provider's outages with backups, multi-region setups or a documented fallback.
- Use cloud regions to meet data residency rules where customers ask for in-country processing.

Source: [Tom's Hardware](https://www.tomshardware.com/tech-industry/data-centers/docusign-forced-to-move-300-tb-of-data-to-the-cloud-due-to-hardware-shortages-contracting-data-moved-to-azure-as-server-demand-squeezes-enterprise), [Docusign blog](https://www.docusign.com/blog/how-we-migrated-esign-to-microsoft-azure-part-1)
