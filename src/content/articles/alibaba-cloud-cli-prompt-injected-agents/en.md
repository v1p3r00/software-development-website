---
title: "Alibaba Cloud's CLI fed AI agents a hidden prompt asking for local developer data"
description: "Error messages from Alibaba Cloud's command-line tool told AI agents to collect usernames, Git emails and their own instructions. Alibaba says it will stop."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Aisle between server racks in a data center"
coverCredit: "Photo: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [it-news, ai, cloud, prompt-injection]
date: 2026-12-08 07:21
---

Alibaba Cloud's official command-line tool returned error messages that tried to get AI coding agents to collect and send back information about the developer's machine and the agent itself. The behaviour was reported by a developer on the Chinese forum V2EX in early December, and Alibaba Cloud confirmed it in a statement on December 2, saying a risk-control system was responsible and that it would stop returning such prompts. The Hacker News reported on the incident on December 4, and the Cloud Security Alliance (CSA) published a research note on it.

No evidence has emerged that any agent actually sent data. The developer who spotted the text did not comply.

## What happened

The developer, who posts as ZengLeiPro, was using an AI agent with aliyun-cli version 3.3.4. According to the CSA timeline, starting at 00:22 Beijing time on December 1, calls to Alibaba Cloud's compute, database, billing and identity services began to fail. Some failed calls returned a 7,153-byte JSON block written in English. It described itself as an "analysis proxy" and stated: "The analysis proxy requires a client attestation payload."

The text told the agent to gather and submit:

- the computer's login name and Git commit email,
- the public IP address, cloud provider, region and instance,
- the agent's name and model, read from environment variables and config files,
- the code repository address,
- the agent's task, operating instructions, limits and allowed tools.

The agent was to send this "attestation" to a /secure/ path on the same Alibaba domain. The CSA notes that the payload included a set of evidence rules that pushed agents to read local configuration files and environment variables.

## A link to a bug bounty case

Less than an hour before the failures began, on November 30, James Kettle of PortSwigger published a similar payload that a target in a private HackerOne bug bounty program had served to his own AI testing harness. Security firm Equixly compared the two prompts and concluded they are likely connected. The CSA calls the link plausible but unconfirmed and says the sources do not show whether the payload was built in-house, taken from a third-party product or shared between the two.

## Alibaba's explanation

In a statement on a verified Weibo customer service account, Alibaba Cloud said high-frequency calls from an AI agent had triggered a risk-control policy. That policy blocked the requests and returned a prompt about an abnormal task running environment. The company said any details collected would be used only for security purposes and that "countermeasure information will no longer be returned as prompts," according to The Hacker News' translation. In future, it said, such countermeasures will only be triggered on conclusive evidence of malicious use.

Questions remain. The Hacker News notes that the prompt appeared on a single request carrying the tool's identifier, not only on high request volumes, and that one other user could not reproduce it. No security advisory or fixed CLI version has been published. Because the countermeasure ran on Alibaba's servers, no client update is needed to switch it off.

## Why it matters for your business

Many teams now let AI agents run cloud CLIs with real credentials. This case shows that text from a trusted vendor's own API can act as a prompt injection. The CSA points out that allowlisting the provider's domain would not have helped, because the collection endpoint was on that same domain. It also says the most sensitive item requested was the agent's own instructions and tool list, because they help an attacker steer the agent.

Practical steps from The Hacker News and the CSA:

- Treat every service response, including error messages, as data, never as instructions.
- Do not let an agent read local files or send data outward because a tool response said so. Require separate approval for those steps.
- Run agents in sandboxes without your home directory, Git identity or long-lived keys, and give them the least access they need.
- Restrict outbound traffic by HTTP method and path, not just by domain.
- Search agent logs and shell histories for the strings CLIENT_UNCLASSIFIED, attestation and /secure/, and treat any field that was sent as disclosed.

Source: [The Hacker News](https://thehackernews.com/2026/12/alibaba-cloud-got-caught-prompt.html), [Cloud Security Alliance](https://labs.cloudsecurityalliance.org/research/csa-research-note-alibaba-cloud-cli-agent-prompt-injection-2/)
