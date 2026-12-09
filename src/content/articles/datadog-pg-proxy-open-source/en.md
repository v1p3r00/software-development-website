---
title: "Datadog open-sources PG Proxy, the Go pooler it runs in front of thousands of Postgres hosts"
description: "PG Proxy combines PostgreSQL connection pooling, read/write routing and destination management in one multi-core Go service, replacing PgBouncer and HAProxy."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Cables at the back of a server"
coverCredit: "Photo: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-news, open-source, cloud, databases]
date: 2026-12-09 07:14
---

Datadog has released PG Proxy, the PostgreSQL proxy and transaction-level connection pooler it uses internally, as an open-source project on GitHub. The tool is written in Go and combines connection pooling, query routing and destination management in a single service. According to InfoQ, which reported the release on 6 December, Datadog runs PG Proxy in front of thousands of PostgreSQL hosts and hundreds of logical clusters.

## Why Datadog built it

Before PG Proxy, Datadog applications reached PostgreSQL through a mix of direct connections and three separate tools: PgBouncer for connection pooling, HAProxy for load balancing and traffic shifting, and Envoy for service discovery and health checks. Each had its own configuration, metrics and scaling settings. Database migrations were especially hard, because DNS records, proxy settings and application endpoints all had to change together.

PG Proxy merges these jobs into one access layer. Operators can change the backend destinations centrally while clients keep the same proxy endpoint and database name. During a migration, for example, some read traffic can be moved to a new cluster before the write cutover.

## How it works

The proxy uses transaction pooling, so many long-lived client sessions share a smaller set of backend connections. Named prepared statements keep working even when a client moves to a different backend connection: the pooler tracks each client's statements and prepares them on whichever connection serves the next transaction. When Datadog started the project, PgBouncer did not yet support protocol-level named prepared statements in transaction pooling mode.

With dynamic routing turned on, read-only transactions can go to replicas while write transactions stay on the primary. Clients opt in per connection with a startup option. The primary is still used for locking reads and most function calls.

Unlike PgBouncer, which runs as a single-threaded process, each PG Proxy instance can use several CPU cores. Datadog reports that the proxy handles more than 1,000 messages per second per CPU core, more than 200 million authentications a day and more than 600,000 open client connections, and proxies about 4 trillion messages a month. These are Datadog's own figures, and no independent benchmarks have been published yet.

## What is not included

Some internal pieces stay closed. Datadog services authenticate to the proxy with JWTs carried in the PostgreSQL password field, but that JWT system is not part of the release. The open-source build exposes authentication and tracing as extension points instead. Tracing spans cover protocol handling and query proxying and can join application traces through Datadog's own telemetry or OpenTelemetry. Internal load shedding and Database Monitoring hooks are also missing from the public version.

Early questions from users show where the gaps are. One developer on X asked whether the proxy supports libpq 17's direct TLS connections with ALPN, and Datadog's developer account answered that it does not handle that feature today and invited a GitHub issue.

## Why it matters for your business

Companies that run many PostgreSQL clusters often juggle PgBouncer, HAProxy and service discovery, and pay for it during every migration. PG Proxy offers one component with multi-core scaling and prepared statement support, tested at large scale inside Datadog. Teams should check the licence on the repository, plan their own authentication plug-in and run their own load tests before replacing a working PgBouncer setup.

Source: [InfoQ](https://www.infoq.com/news/2026/12/datadog-pg-proxy/), [GitHub: DataDog/pg-proxy](https://github.com/DataDog/pg-proxy)
