---
title: "AWS lets companies run Claude in their own data centres"
description: "Through AI Factories and Bedrock, prompts and outputs stay hidden from both Amazon and Anthropic."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Split ergonomic keyboard used for programming"
coverCredit: "Photo: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [ai-news, developer-tools]
date: 2026-12-20 16:00
---

Companies can now run Anthropic's Claude in their own data centres for the first time. AWS and Anthropic announced the option at AWS re:Invent on 1 December, TechCrunch reported. Claude is offered on premises through AWS AI Factories and Amazon Bedrock.

## How AI Factories work

AI Factories is a fully managed AWS system that runs inside a customer's own building. It used to be described as a private cloud. The customer supplies power and data centre space, and Amazon provides and manages everything else: AWS Trainium AI chips, Nvidia GPUs or both, plus networking, storage, databases and other AWS services. The offering is aimed at organisations in the most sensitive and secure fields, which can use AWS cloud services this way without sharing physical hardware with anyone else.

Alongside it, AWS announced Claude Managed Agents for Amazon Bedrock, a service that lets companies run agents built on Claude inside their own AWS infrastructure.

## Keeping data away from the model maker

A key part of the deal is Nitro v7, a new version of Amazon's server hardware that isolates workloads so that neither the model provider nor AWS can see a customer's data. That includes prompts, outputs and uploaded files. Amazon says this is one reason Anthropic agreed to let Claude run on premises. It also means Amazon and Anthropic cannot use this "context exhaust" to train models or build competing products.

TechCrunch notes that many large companies have been turning to open-weight models, which they can run on their own hardware, precisely to keep their data private. By making Claude available in customer data centres, Anthropic can reach regulated organisations, such as banks, hospitals and government agencies, that would otherwise avoid a closed model served from the cloud. Amazon announced its own open-weight model, Ergo, at the same conference. Neither company gave a general availability date, regions, prices or the exact Claude versions included.

Source: [TechCrunch](https://techcrunch.com/2026/12/01/aws-is-making-anthropic-claude-available-on-premises-for-the-first-time/), 1 December 2026
