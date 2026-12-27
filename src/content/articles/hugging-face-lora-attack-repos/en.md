---
title: "More than 40 Hugging Face repositories were used to test attacks on AI infrastructure, JFrog says"
description: "The files posed as LoRA models and probed servers that load them. JFrog says signs point to fal.ai as the target but cannot confirm a successful break-in."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Cluster of GPU computing nodes linked by cables"
coverCredit: "Photo: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-news, ai, security, hugging-face]
date: 2026-12-27 07:20
image: /articles/hugging-face-lora-attack-repos/share.jpg
---

Security company JFrog has found more than 40 repositories on Hugging Face that it says served as a test lab for attacks on AI infrastructure. The research, written by Ofri Ouzan and dated December 23, describes files that looked like small add-on models but were built to probe the servers that download and process them. JFrog cannot confirm that any target was actually compromised.

## Two accounts, one day

Two accounts published the material on December 20. One, reyaelora7976, was created that same day and posted about 40 model repositories. The other, introvoyz041, has existed since July 30, 2023, had about 65 followers and a long record of unrelated machine learning uploads.

JFrog connects them through a shared address for collecting data, identical model description text and matching campaign markers. Two of the descriptions appeared 164 seconds apart. The researchers cannot say whether one person runs both accounts or whether the older one was taken over.

## What the files tried to do

The repositories imitated LoRA models. LoRA is a common way to adapt a large AI model with a small extra file, for example to give an image generator a certain style. Many online services let customers point to such a file on Hugging Face, and the service then loads it on its own servers.

That loading step was the focus of the tests, according to JFrog. The set included:

- files in Python's pickle format, which can run code when opened, meant to collect environment settings and cloud data
- probes that tried to make the server contact internal services and the metadata addresses of AWS and Google Cloud
- damaged SafeTensors files that test how strictly a service checks its input
- text fields designed to slip content into later processing steps

In one repository the change history alternated between harmless and malicious versions of a file. JFrog reads this as a test of whether a file could be swapped after a security check but before loading.

## fal.ai as the likely target

Several indicators point to the LoRA processing system of fal.ai, a platform for running AI models, JFrog says. That is the researchers' assessment. "Although we cannot confirm that the suspected target was successfully compromised," they write, the files show attempts to gather data and reach internal services.

The operator's goal is also unknown. Neither JFrog's post nor the report by The Hacker News says whether fal.ai or Hugging Face has responded, or whether the repositories have been removed.

## Why it matters for your business

If you only use a hosted AI tool, there is nothing you need to install or change. If your company runs a service that loads models chosen by users, treat every such file as untrusted code.

Accept the SafeTensors format instead of pickle, and check the content, because a file extension proves nothing. Load models in an isolated environment that has no passwords in its settings, no access to cloud metadata and no open route to internal systems. Pin a model to an exact version and run the check on the same copy that you load. An old account with followers is no guarantee either, as this case shows.

Developers who download models for their own projects should follow the same rules on their work computers, where saved access keys are often easy to reach.

Sources: [JFrog](https://research.jfrog.com/post/hf-commit-history-exposed-an-attackers-ai-infrastructure-testing-lab/), [The Hacker News](https://thehackernews.com/2026/12/researchers-uncover-40-hugging-face.html)
