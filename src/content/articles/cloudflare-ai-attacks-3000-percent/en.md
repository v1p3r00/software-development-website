---
title: "Cloudflare reports a 3,000 percent jump in calls for help with cyberattacks since December 1"
description: "The company blames attackers who use autonomous AI tools. Test and staging sites are often hit first, and Cloudflare gave no absolute call numbers."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Aisle between server racks in a data center"
coverCredit: "Photo: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [it-news, security, ai]
date: 2026-12-24 07:46
image: /articles/cloudflare-ai-attacks-3000-percent/share.jpg
---

Cloudflare says calls to its incident response team have risen by 3,000 percent since December 1. In a blog post dated December 22, the internet infrastructure company links the jump to attackers who use autonomous AI tools. It says nation-state groups that target government systems are among them.

## Read the number with care

A rise of 3,000 percent means about 31 times as many calls as before. Cloudflare did not say how many calls that is. TechCrunch asked for more detailed growth data and did not get an immediate answer.

The team, called REACT, is also fairly new. It was launched in October 2025 to connect organizations with experienced responders, so the starting point may have been low. Cloudflare sells protection against such attacks, and its post promotes some of its own products.

There are other signs of pressure, though. TechCrunch refers to a Reuters report that cybersecurity firms are turning away hacking victims.

## Test sites are hit first

According to Cloudflare, AI-driven attacks often begin at staging, test and preview sites. These copies of a website usually have weaker protection and monitoring than the live version. They may still contain real code, working credentials or a copy of customer data.

The attacking tools also learn from error messages. Cloudflare describes cases where an AI agent switched to another route within seconds or changed the browser it claimed to be. In one case it refined its attack over about 22 minutes, using 35 addresses in the Tor network.

## Stolen keys and flaws in logic

In another incident, a single read-only access token was enough to copy more than 28 GB of data in roughly 10 hours.

Cloudflare says attackers increasingly look for mistakes in how an application works, such as missing checks on who may open a document. In one case, someone downloaded 7,156 documents within 24 hours by going through their numbers in sequence. Classic methods such as SQL injection play a smaller role in these attacks.

This kind of flaw is hard to spot with simple filters, because every single request looks normal. Only the pattern gives the attack away.

## What Cloudflare recommends

- Make a list of every domain, subdomain and API that can be reached from the internet, including forgotten ones.
- Put test sites and internal applications behind a login.
- Set firewall rules to block attacks. "Log-only rules do not stop cyber attacks," the company writes.
- Limit requests per token or session and not only per IP address, with stricter limits on exports and on pages that return a lot of data.

The company also recommends its Autonomous WAF, a firewall that is in closed beta for Enterprise customers. The other steps can be taken with tools from any provider.

## Why it matters for your business

Small companies often have an old test version of their website that nobody remembers. Ask your developer or agency for a full list of such addresses this week. Delete what you do not need and put a password in front of the rest. Test copies should never contain real customer data.

Then check two more things. See whether detailed error messages are switched off on the public site, and whether a logged-in customer can open another customer's invoice by changing a number in the address. If that works, fix it before anything else.

Finally, write down who you would call in an emergency. If response teams are as busy as these reports suggest, finding help during the holidays may take longer than usual.

Sources: [Cloudflare](https://blog.cloudflare.com/defending-against-ai-powered-cyber-attacks/), [TechCrunch](https://techcrunch.com/2026/12/23/cloudflare-reports-3000-jump-in-cyberattack-response-calls-in-december-as-ai-hacking-takes-off/)
