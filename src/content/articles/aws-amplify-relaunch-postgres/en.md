---
title: "AWS relaunches Amplify with managed Postgres, auth and flat monthly plans"
description: "Amplify Gen 3 bundles hosting, PostgreSQL, authentication and a generated Data API on one plan, with a free tier and paid plans from 20 dollars a month."
cover: "/images/library/lib-ai-datacenter-2/cover.webp"
coverAlt: "Rows of servers in a university data center"
coverCredit: "Photo: Christopher Bowns / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Virginia_Tech_-_data_center.jpg"
tags: [it-news, cloud, web-development, software]
date: 2026-12-09 07:32
---

Amazon Web Services has relaunched Amplify, its service for building and hosting web apps, as a single full-stack platform. Announced around re:Invent and detailed by InfoQ on 7 December, the new version combines web hosting, managed PostgreSQL, user authentication and a Data API generated from the database, all billed on one monthly plan. The service is generally available in nine regions: US East (N. Virginia and Ohio), US West (Oregon), Europe (Ireland, London and Stockholm) and Asia Pacific (Mumbai, Sydney and Tokyo).

AWS says existing Amplify apps keep running without code changes. The developer guide calls the new version Amplify Gen 3. It drops the AppSync and DynamoDB foundation that Gen 2 was built on and uses PostgreSQL, the Better Auth library and PostgREST instead.

## What changes for developers

There is no instance sizing to choose. The backend sleeps when idle and wakes within seconds. Schema changes are written as SQL migrations committed with the app, and permissions are expressed as row-level security policies inside PostgreSQL.

Developers are not tied to the generated API. Tools such as psql, Drizzle and Prisma can connect to the database directly, the pgvector and PostGIS extensions can be enabled, and a command exports the data. A new `amplifygen3` command group arrives in the AWS CLI. Amplify detects more than 15 frameworks and ships server-side rendering adapters for Next.js, Nuxt, Astro and SvelteKit. Every app gets a preview and a production environment from the first day.

Each Git branch gets its own backend, database, users and keys, and migrations run before a new version goes live. Teams can roll back to any of the last 50 deployments without a rebuild. Local backends run in Docker or Finch with the same migrations and auth settings as the cloud.

AWS also added an Amplify skill to its Agent Toolkit, so AI coding agents can deploy apps. According to InfoQ, the skill makes the agent ask before production deploys, deleting apps or backends, disabling access control or editing production users.

## Pricing and criticism

The Basic plan is free and covers 25 apps and two backends. Pro costs 20 dollars a month and Pro Plus 45 dollars, and an Enterprise plan is listed as coming soon. Paid plans include allowances for compute, backend capacity and database storage, plus 7 or 14 days of point-in-time recovery. Overage billing is off by default, nothing is priced per seat, and services such as S3 and Bedrock are billed separately.

Reactions are mixed. Developer Damien Gallagher called it "a clean, sensible bundle" on DEV, but pointed out that by default resources pause when they hit plan limits, so a backend that runs out of compute stays down until someone resumes it manually. He also noted that the SDK and deploy flow are Amplify-specific, that no migration path from Gen 1 or Gen 2 is documented, and that the listed compliance certifications apply to the unreleased Enterprise plan.

On Reddit's r/aws, one user wrote: "Looks like it's going after Supabase's lunch and I'm here for it." Another complained about features gated behind plans. A member of the Amplify team replied that the upcoming Enterprise plan will be pay-per-use and that there is no deprecation timeline for Amplify Hosting or Gen 2 apps.

## Why it matters for your business

Small teams and agencies that build web apps on AWS get a simpler, Supabase-style package with predictable monthly costs. The trade-off is lock-in to Amplify's own SDK and configuration, and the default pause-at-limit behaviour can take a production app offline if nobody watches usage. Teams on Gen 2 should wait for a documented migration path before moving.

Source: [InfoQ](https://www.infoq.com/news/2026/12/aws-amplify-relaunch-postgres/), [AWS News Blog](https://aws.amazon.com/blogs/aws/aws-builds-new-paths-from-idea-to-app-for-developers/), [DEV Community](https://dev.to/damogallagher/aws-amplify-reintroduced-hosting-postgres-and-auth-on-one-plan-49f9)
