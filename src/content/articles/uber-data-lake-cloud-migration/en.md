---
title: "Uber finishes moving its 750-petabyte data lake to Google Cloud after three years"
description: "Seven data center zones and 1.5 million processor cores were moved while production kept running. About 99% of data jobs needed no change by their owners."
cover: "/images/library/lib-ai-datacenter-2/cover.webp"
coverAlt: "Rows of servers in a university data center"
coverCredit: "Photo: Christopher Bowns / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Virginia_Tech_-_data_center.jpg"
tags: [it-news, cloud, devops]
date: 2027-01-02 07:07
image: /articles/uber-data-lake-cloud-migration/share.jpg
---

Uber has moved its entire batch data lake, about 750 petabytes, from its own data centers to Google Cloud. The migration took around three years and reached 100% in November 2026, the company writes on its engineering blog. InfoQ covered the project on December 30.

A data lake is a central store for raw data that analysts and automated jobs work with. Uber's ran on Apache Hadoop, in seven zones of its own data centers, with 1.5 million processor cores. Production kept running during the whole move.

## Why it could not be done in one step

Uber names four limits it had to work within:

- each zone had to be completely empty before it could be shut down
- the budget for cloud capacity was fixed
- the network link between the old and the new environment had limited capacity
- production could not stop, and data could be late only by a limited amount of time

A simple copy was therefore not enough. The authors describe the work as "less a data copy than a three-year exercise in running two data lakes as one."

## Two lakes that look like one

For this purpose Uber built a system called Cloudlake. Data jobs ask for a table by name and do not need to know where it is stored.

The most important rule is that every dataset can be written in only one place at a time. Writing anywhere else is blocked. This prevents two different versions of the same data from appearing.

Uber copied selected datasets to both sides. At the peak in early 2025, 54% of the data existed in both environments. By the second quarter of 2026, more than 85% was only in the cloud.

A separate service measures how far behind each copy is and sends queries to the place where the data is fresh enough. Scheduled jobs wait until their inputs are ready, or until a set time limit passes.

## Old paths, new storage

Hadoop's file system and Google Cloud Storage work differently, and many older jobs had storage addresses written directly into their code. Uber built a translation layer that turns the old paths into the new ones while a job is running.

Groups of related jobs were moved together. The system first did a trial run, then copied the data, paused the jobs between two scheduled runs and handed over the right to write. If something failed, it went back to the previous state.

According to Uber, about 99% of the jobs moved without any change by their owners. In nine out of ten cases, copies were less than two minutes behind.

## What remains open

Uber's post concentrates on the engineering. InfoQ quotes readers who asked whether the move actually saves money, and one who argued that the company's own data centers must have been cheaper. The summaries we read contain no cost figures. Uber promises further posts about individual parts of the system.

All the results come from Uber itself and have not been checked by an outside party.

## Why it matters for your business

Few companies have 750 petabytes, but the same problems appear when a small firm moves a database, a web shop or a file server.

- **Decide which system is in charge.** At any moment, only one place should accept changes to a given set of data.
- **Move in groups.** Programs that use the same data should move together.
- **Do a trial run and keep a way back.** Write down in advance when you will stop and return to the old system.
- **Calculate the double costs.** During the change you pay for both the old and the new environment.
- **Stop if you can.** A Medium author quoted by InfoQ writes: "Running two systems as one is only worth it when you cannot stop." For many small companies, a planned weekend outage is cheaper and safer.

Source: [Uber](https://www.uber.com/us/en/blog/uber-data-lake/), [InfoQ](https://www.infoq.com/news/2026/12/uber-data-lake-migration/)
