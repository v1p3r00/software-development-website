---
title: "Netdata says small open-weight models can find outage root causes when fed anomaly data"
description: "In Netdata's tests across 50 outage scenarios, models running on one or two workstation GPUs matched frontier LLMs, though details can still be made up."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Aisle between server racks in a data center"
coverCredit: "Photo: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [it-news, ai, devops]
date: 2026-12-20 07:31
image: /articles/netdata-open-models-diagnose-outages/share.jpg
---

Observability company Netdata says small open-weight language models can identify the root cause of infrastructure outages about as reliably as large frontier models, as long as they get the right data up front. The Register reported the findings on December 18, 2026, based on Netdata's own tests of 10 models across 50 outage scenarios. Netdata also warns that the specific details in the models' answers are still prone to hallucination.

## Changing what the model sees

The results come from a change in how Netdata feeds its AI. Its MCP plugins from 2025 let a model call tools to fetch monitoring data on its own. In practice, according to The Register, models often ran narrow searches through logs instead of reading the data in full.

CEO and founder Costa Tsaousis explained the issue to The Register: "The problem that it has is that Claude will never get 250 kilobytes of text from a tool and read it."

The new approach turns the job around. Netdata's machine learning anomaly detection first picks out the metrics that behaved unusually during an incident and places that anomalous data directly in the model's context. The model can still make tool calls, but its task is to explain the anomalies it has been given rather than investigate an outage from scratch.

Tsaousis also argued that playbooks and predefined skills only go so far, because "most of the big outages are things that could not be predicted."

## The test results

According to Netdata's figures, as reported by The Register, almost all of the tested models identified the root cause correctly. GLM-5.3-Flash, running on a pair of Nvidia RTX Pro 6000 workstation GPUs, reportedly found the cause in every scenario. Qwen3.8-Flash-Next and a smaller GLM-5.3 Flash variant, both small enough to run on one or two such GPUs, also performed well. GLM-5.3 failed once, and Qwen3.7-Plus was the only model the report describes as failing outright. Parameter counts were not given.

These are Netdata's own benchmarks and have not been independently verified.

## Hallucination remains a problem

Even when a model pointed to the right root cause, the specifics in its explanation could still be invented. For that reason Netdata presents its "Ask AI" feature as a starting point for an investigation, not a replacement for one. According to The Register, Tsaousis said the approach "requires an experienced eye."

## Pricing and deployment

The feature is included in Netdata's existing per-node pricing, with no separate charge. Customers who cannot send data to Netdata's API endpoint, for regulatory or other reasons, can connect their own model endpoint instead. That is where the open-weight results matter most: a company could run the analysis on its own hardware.

## Why it matters for your business

For operations teams, the useful lesson is about data preparation more than model choice. A smaller model that receives a filtered set of anomalies can perform close to an expensive frontier model that has to dig through raw logs itself. That opens the door to running AI-assisted incident analysis on premises, which helps organizations that cannot ship telemetry to an outside service. The hallucination warning still applies. AI output from an incident should be treated as a lead to check against the actual metrics and logs, and an engineer should confirm the cause before anyone acts on it.

Source: [The Register](https://www.theregister.com/ai-and-ml/2026/12/18/open-weight-models-as-good-as-frontier-llms-for-diagnosing-outages/5317820)
