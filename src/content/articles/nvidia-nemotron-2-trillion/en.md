---
title: "Nvidia is developing a Nemotron model with about 2 trillion parameters, researcher says"
description: "George Grigorev says the flagship model will arrive in 2027 with around 100 billion parameters active at a time. Nvidia has not announced it officially."
cover: "/images/library/lib-ai-datacenter-2/cover.webp"
coverAlt: "Rows of servers in a university data center"
coverCredit: "Photo: Christopher Bowns / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Virginia_Tech_-_data_center.jpg"
tags: [it-news, ai, nvidia]
date: 2026-12-29 07:29
image: /articles/nvidia-nemotron-2-trillion/share.jpg
---

Nvidia is working on an AI model with roughly 2 trillion parameters, according to George Grigorev, a researcher at the company who works on training such models. Grigorev spoke about it in an interview with MTS Markets, and Wccftech reported on it on December 28. The model is expected "later next year," which means 2027.

Parameters are the numbers a model learns during training. More of them can store more knowledge, but they also need more memory and computing power.

## Only a part works at a time

Grigorev described it as a "two-trillion-ish, 100B active parameter model." So the total is approximate, and about 100 billion parameters are used for each token, the small pieces of text a model processes.

This design is called mixture of experts. The model consists of many specialized parts, and only some of them are switched on for each step. That makes an answer cheaper to compute than in a model that always uses all 2 trillion. All of the parameters still have to be kept in memory, however.

A rough calculation of our own shows the scale. Even if every parameter is compressed to half a byte, 2 trillion of them take up about 1 terabyte. No ordinary PC or single graphics card can hold that.

## A claim of six times the speed

"We are stating 6x faster," Grigorev said. The article does not explain what the comparison is with, so the number says little for now. According to the researcher, Nvidia is concentrating on speed and on the amount of text that can be processed on Vera Rubin, its new data center platform.

## A smaller version for the desk

A reduced model that can run locally is planned as well. Grigorev said Nvidia can "prune under-used experts," which means removing the parts that are rarely needed. The target is the DGX Spark, Nvidia's small computer for AI developers. Wccftech describes this work as being at an early stage. The size of the smaller model was not given.

## What we do not know

The report rests on a single interview. It contains no official Nvidia announcement, exact date, test results, price or license terms. Plans for a model that is still in development can change.

It is also not clear from the article how the model relates to [Nemotron 4](/articles/nvidia-nemotron-4-open-models/), the open model family that Nvidia presented in December. The first of those models, Nemotron 4 Super, is due in early 2027.

## Why it matters for your business

There is nothing to buy or decide yet. A model of this size would run in data centers, so most companies would use it through a cloud service, if at all.

The smaller version may turn out to be more useful, because a model on your own hardware keeps documents inside the company. If this interests you, test one of the open models that already exist on a real task, such as sorting incoming emails. You will learn what quality you need, and it will be easier to judge new models when they appear.

Source: [Wccftech](https://wccftech.com/nvidia-2t-parameter-nemotron-model-2027-launch/)
