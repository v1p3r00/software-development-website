---
title: "ChatGPT web and Codex Web hit by hour-long outage on 10 December, OpenAI deploys fix"
description: "Users could not load conversations, Projects, GPTs and other ChatGPT web features on Thursday. OpenAI says error rates returned to normal after about an hour."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Cables at the back of a server"
coverCredit: "Photo: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-news, ai, openai]
date: 2026-12-11 07:33
image: /articles/chatgpt-codex-outage-december/share.jpg
---

OpenAI's ChatGPT on the web and Codex Web suffered elevated error rates for roughly an hour on Thursday, 10 December. According to OpenAI's status page, users ran into errors loading ChatGPT conversations and Dots, setup failures in ChatGPT Work, and problems with a range of other web features. OpenAI identified the cause, deployed a fix and declared the incident resolved about 67 minutes after it first reported the problem. BleepingComputer reported on the outage while the fix was rolling out.

The incident, titled "Elevated errors with ChatGPT web and Codex Web", was classified on the status page as degraded performance rather than a full outage. OpenAI has not said what caused it or how many users were affected.

## What broke

OpenAI's first update read: "We are investigating errors loading ChatGPT conversations on the web and Dots, along with setup failures in ChatGPT Work." About half an hour later the company wrote: "We have identified the cause of elevated errors affecting ChatGPT on the web and are deploying a fix to mitigate the issue."

That second update listed a wider set of affected actions: loading Dots, Projects, GPTs, Pages and Sites, access to the Admin Console, and file downloads. The formal component list on the status page names Conversations, ChatGPT Work, Dots, Space and Sites on the ChatGPT side, plus Codex on Web. The two lists do not fully match, so the exact scope of the disruption is not clear. Only web-facing components were listed, and OpenAI did not report problems with its API.

## How the fix rolled out

Roughly an hour after the first report, OpenAI said it had "applied a mitigation for elevated errors affecting ChatGPT web features", with some metrics improving and ChatGPT Work broadly recovering. A few minutes later it wrote: "Error rates have returned to normal across the affected ChatGPT features and Codex Web." The final update said: "The issue affecting ChatGPT and Codex Web is resolved," and included an apology for the disruption.

OpenAI's status page measures availability in aggregate across all subscription tiers, models and error types, so individual experiences could vary. Some users may have seen a few failed loads, others could not reach their work at all.

## Not the first time

Outages of OpenAI's consumer services are not rare. Outage trackers such as UptimeRobot also logged a disruption on 4 December, and OpenAI has had several larger incidents affecting ChatGPT and Codex this year, including in April and July. The company publishes write-ups for some major incidents on its status site, but it has not said whether it will do so for this one.

The timing matters for developers. Codex Web is the browser version of OpenAI's coding agent, which runs coding tasks in the cloud. An outage on the web interface can interrupt that work even when the underlying models are still running.

## Why it matters for your business

An hour of downtime is short, but it shows how dependent many workflows have become on a single AI provider's web interface. If your team uses ChatGPT Projects, GPTs or Codex for daily work, keep important prompts, files and outputs in your own systems rather than only inside the service, and make sure people know where to check status (status.openai.com) before they start troubleshooting their own network. For critical automated workflows, using the API with retries, or keeping a second provider as a fallback, reduces the impact of incidents like this one.

Source: [OpenAI Status](https://status.openai.com/incidents/01M9FMQASSJSZ0Q3SJ4NW2ZMPN), [BleepingComputer](https://www.bleepingcomputer.com/news/artificial-intelligence/chatgpt-web-and-codex-are-experiencing-outages-openai-is-rolling-out-a-fix/), [Let's Data Science](https://letsdatascience.com/news/openai-resolves-elevated-errors-across-chatgpt-web-and-codex-f2423be6)
