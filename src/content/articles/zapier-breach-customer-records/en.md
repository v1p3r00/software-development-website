---
title: "Zapier breach exposed customer records and possibly API keys typed into Zaps"
description: "An intruder had access to Zapier's internal analytics tool from March 30 to July 27, 2026. Some customers need to replace passwords and API keys."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-news, security, cloud]
date: 2027-01-02 07:44
image: /articles/zapier-breach-customer-records/share.jpg
---

Automation service Zapier has disclosed that an unauthorized third party could query customer records and Zap configurations in its internal analytics tool for almost four months. The access ran from March 30 to July 27, 2026. Zapier published its security bulletin on December 31, 2026 and says the investigation is still under way.

The most urgent point concerns credentials. If you typed an API key or a password directly into a step of a Zap, Zapier advises treating it as exposed and replacing it.

## How the intruder got in

The third party used the account of a Zapier team member to reach Looker, the analytics tool, and worked with the permissions that account already had. Zapier has not said how the account was taken over. It has also not said how many customers are affected.

The company suspended the account and ended its sessions. Internal analytics tools now require single sign-on and multi-factor authentication without exceptions.

## What was and was not exposed

According to the bulletin, the queries involved:

- names and email addresses of customers
- hashed passwords, which cannot be read directly
- part of the content of customer support tickets
- the configuration of Zaps, including values typed straight into their steps

The last item covers API keys, bearer tokens, authorization headers and passwords entered in Webhooks steps, in Code by Zapier steps or in URLs. Zapier cannot confirm which of these values were kept or used.

Credentials saved through App Connections are in a different position. Zapier has no evidence that they were exposed, and they do not need to be changed unless the same value was also typed into a step. This applies to the official integrations, API by Zapier and private apps.

Zapier also has no evidence that the intruder saw the data that passes through Zaps when they run, or logged in to individual customer accounts. The exact scope is still being determined. The company is notifying organizations where it has identified credentials that may have been entered into steps.

## Deleting a Zap does not help

Paused and deleted Zaps were part of the data that was queried. "Pausing or deleting a Zap is not sufficient to eliminate risk," the bulletin says. The old key has to be revoked at the service that issued it.

Zapier has released a Credential Cleanup Tool that looks for risky steps and helps move the credentials to App Connections. It has limits. It can miss keys in URLs or in unusual headers, and it does not check deleted Zaps or older versions. A clean result is therefore not proof that no key was exposed.

## Why it matters for your business

Zapier often connects a shop, a CRM, invoicing and email. One key in a forgotten Zap can open another system, so work through these steps in order:

1. **Run the cleanup tool** in your Zapier account and list every step it flags.
2. **Search by hand too.** Look at Webhooks and Code steps, and ask colleagues about Zaps that were deleted or changed since the spring.
3. **Create new keys and revoke the old ones** at each service. Do this at the service itself, because removing the key from Zapier does not disable it.
4. **Check the logs** of those services for calls you do not recognize, starting from March 30, 2026.
5. **Turn on two-factor authentication** in Zapier and change your password if you use the same one elsewhere.

Be careful with messages that mention the incident. Names, email addresses and parts of support tickets can make a fake message convincing. Zapier says it will never ask for passwords or API keys by email, phone or chat.

If personal data of your own customers appeared in support tickets, or if an exposed key opened a system that holds such data, ask your data protection adviser whether you have a reporting duty under the GDPR.

Source: [Zapier security bulletin](https://help.zapier.com/hc/en-us/articles/51564498263181-Security-Bulletin-December-31-2026-Unauthorized-access-to-internal-analytics-tool), [The Hacker News](https://thehackernews.com/2027/01/zapier-breach-exposes-customer-records.html)
