---
title: "DBTrail speeds up heavy PostgreSQL reports with a live copy in Parquet files"
description: "The open-source tool keeps a copy of production data a few seconds old and queries it with DuckDB. In its own test, reports ran about ten times faster."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Cables at the back of a server"
coverCredit: "Photo: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-news, programming, open-source]
date: 2027-01-02 07:08
image: /articles/dbtrail-postgresql-duckdb/share.jpg
---

DBTrail, an open-source tool for database reporting, now supports PostgreSQL. It keeps an almost live copy of production data in Parquet files and runs heavy reports on it with the DuckDB engine. InfoQ described the release on December 31, 2026, and the project published its own benchmark on December 1.

The aim is to stop large reports from slowing down the application that customers use.

## The problem it solves

PostgreSQL stores data by rows. That suits an online shop that reads or changes one order at a time. A report that adds up a whole year of orders has to go through a huge number of rows, and it competes with sales for the processor and disk.

A common solution is a read replica, a second server with the same data. It relieves the main server, but the report itself stays slow because the data is stored in the same way.

Parquet stores data by columns. If a report needs only the date and the amount, it reads just these two columns. DuckDB is an analytical database engine made for this kind of work.

## How DBTrail works

The tool receives changes through PostgreSQL's logical replication and writes them to the copy. Reporting programs connect to a separate address that behaves like PostgreSQL, so many of them should need only a new connection setting.

You can set how old the data may be. If the copy falls further behind, the report runs on the main database. Statements that the copy cannot handle go there as well.

DBTrail also keeps earlier versions of rows. That can help when somebody runs an `UPDATE` or `DELETE` on the wrong data, because the tool can prepare SQL to reverse the change.

## What the test showed

The project compared DBTrail with a PostgreSQL 18 replica on an equally large AWS server. The test ran for six hours with 22 analytical queries while the main database kept receiving new orders.

- The reports were 10.5 times faster on average (geometric mean).
- One full set took about 1 minute on DBTrail and about 18 minutes on the replica.
- The copy was usually 5 seconds behind, and 10 seconds at most.
- Short reads sent through DBTrail were slower, with a median of 3 milliseconds compared with 0.8 milliseconds when sent directly.

These are the maker's own numbers from one type of workload. The source database changed about 260 rows per second, so a busier system may behave differently. The author of the post, Daniel Guzman-Burgos, also says that your results will differ. The test is based on well-known TPC benchmarks, but it is not an official TPC result.

## What to watch before installing

DBTrail supports PostgreSQL 15 to 18 on your own servers, Amazon RDS and Aurora. No extension or change to the tables is needed, but there are conditions:

- `wal_level` must be set to `logical`, and changing it requires a PostgreSQL restart.
- The server needs a publication and a replication slot.
- If DBTrail stops, the slot keeps old log files on the main server, and they can fill the disk.

Set up an alert for the size of the replication slot before you start. The server part runs only on Linux, and RHEL 8 and its derivatives are not supported. The licence is Apache 2.0.

## Why it matters for your business

If your shop or internal system slows down every time accounting runs a monthly report, look for the cause first. An index, a better query or a table with precomputed totals may be enough and costs less to maintain.

A separate analytical copy makes sense when there are many reports, the data is large and a delay of a few seconds does not matter. ClickHouse or a regular export for DuckDB are other options. Do not use the copy where the newest value is essential, for example when checking stock at the moment of purchase.

Start with a test copy of your database and your three slowest reports. Compare the results with the original, not only the time.

Source: [InfoQ](https://www.infoq.com/news/2026/12/dbtrail-postgresql-analytics/), [DBTrail](https://blog.dbtrail.com/postgresql-heavy-reports-in-seconds/), [GitHub](https://github.com/dbtrail/dbtrail)
