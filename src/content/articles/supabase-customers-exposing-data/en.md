---
title: "Misconfigured Supabase apps expose user data to the web"
description: "Many of the leaky apps were built with AI coding tools and shipped without access rules."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-news, security, data-breach, dev]
date: 2026-09-25 20:45
---

Thousands of apps built on Supabase, a popular backend platform for developers and AI coding tools, are exposing personal data to the open web, according to research by the security firm UpGuard. The researchers found 16,326 Supabase databases with readable tables. TechCrunch reported the findings on 25 September 2026.

## What was exposed

UpGuard's report, published on 23 September, says 55.8 percent of the exposed databases contain some personal information. Names appeared in 42.8 percent, email addresses in 38.8 percent and phone numbers in 25.8 percent. Credentials appeared in 9.7 percent, and passwords or PINs in 8.2 percent. TechCrunch also mentions addresses and authentication tokens.

The examples are wide-ranging. They include private conversations with sex workers on an Indian adult streaming site, thousands of licence plates from a US valet service, contact details of users of an immigration and relocation service, a database belonging to an African government's consulate in France and a database from a virtual SIM farm used to intercept one-time passcodes, typically for scams.

## How it happens

To find the exposures, UpGuard identified about 300,000 domains with signs of Supabase and checked whether a "users" table could be read. The report names several causes. Row Level Security, the Supabase feature that limits which rows each user can see, was not enabled by default for tables created through the API, which is how coding agents usually create them. Supabase turned it on by default only for tables made in its Table Editor. In other cases, policies existed but did not restrict access properly, or public keys in client-side code were treated as if they were secret.

UpGuard links the problem to AI-assisted "vibe coding." Supabase is a favourite backend of AI coding agents, and many people building apps this way have little engineering experience and may not know that extra configuration is needed.

## Supabase's response

Supabase CISO Bil Harmer told TechCrunch the company had not seen the research and that projects are "secure by default." Harmer described security as a shared responsibility: "We provide secure defaults and tooling, and customers control how their own projects are configured." Supabase notifies customers when it finds issues.

## Why it matters

The pattern resembles earlier waves of exposed cloud storage buckets and databases, which only declined after providers changed their defaults. UpGuard argues that a similar change is needed here. Anyone running an app on Supabase should check that Row Level Security is enabled on every table and that only the public key is used in client code.

Also reported by: [UpGuard](https://www.upguard.com/labs/research/everything-everywhere-systemic-data-exposure-in-supabase-apps)

Source: [TechCrunch](https://techcrunch.com/2026/09/25/some-supabase-customers-are-publicly-exposing-reams-of-peoples-data-to-the-web/), 25 September 2026
