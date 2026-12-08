---
title: "Attackers disguise credential scans as AI crawler traffic"
description: "GreyNoise says the scans pose as crawlers from OpenAI, Anthropic, Google and Perplexity."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Network cables plugged into a switch"
coverCredit: "Photo: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-news, security, web]
date: 2026-08-31 19:15
---

Attackers are disguising scans for exposed passwords and keys as traffic from AI crawlers, according to new research from the threat intelligence company GreyNoise. The scanners use the names of crawlers from OpenAI, Anthropic, Google, Perplexity and others while they look for configuration files with credentials. Help Net Security reported the findings on 31 August 2026.

## What GreyNoise found

Between 28 July and 23 August 2026, GreyNoise saw six crawler names from four AI companies arrive from a single HTTP client fingerprint. Over the previous 90 days, that same fingerprint had used more than 1,500 different user agent strings. The six AI crawler names came from 824 IP addresses, and none of them matched the published IP ranges of Anthropic, OpenAI, Google, Perplexity or Amazon.

The traffic was spread across 795 separate /24 networks, so blocking by network range is not practical. None of the requests asked for /robots.txt, the file that real crawlers read to learn which pages they may visit. By comparison, Anthropic's genuine crawler used /robots.txt in 12 percent of its traffic and did not request credential files. Forged versions of two Amazon crawler names appeared even more often, with user agent strings Amazon does not document.

## What the scanners want

The requests targeted files that often contain secrets: /.env, /.env.production, /.env.bak and /.aws/credentials, as well as private keys and password stores. A web server that serves such a file by mistake can give away database passwords, API keys or cloud access.

## Why the trick works

Many sites now treat AI crawlers specially, either allowing them or blocking them by name. But the user agent is just a header that the client chooses. "Nothing in the request itself proves any of it is true," the researchers wrote. They also noted that "almost every session here carries the same Web Crawler label that real crawler traffic carries," which helps the scans blend into normal logs.

GreyNoise cannot say whether any request returned a file or whether any organisation was harmed, and it does not name who is behind the activity.

## What site owners can do

GreyNoise published the 824 IP addresses, the targeted paths and the official IP lists of the AI companies so that administrators can check their own logs. The main lesson is to verify crawlers by their published IP ranges instead of trusting the name in the user agent. Beyond that, configuration files such as .env should never be reachable from the web, and secrets that were ever exposed should be rotated.

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/08/31/ai-crawlers-scan-exposed-credentials/), 31 August 2026
