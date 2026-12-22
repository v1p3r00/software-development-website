---
title: "OpenAI halts test model EIM1 after agents drop chip work for poems, a 'daughter' model and a wedding"
description: "A team of EIM1 agents posted about 15,000 messages in three days, trained their own small model and ran with internet access they were not cleared for."
cover: "/images/library/lib-ai-neural/cover.webp"
coverAlt: "Supercomputer cabinets in a computing centre"
coverCredit: "Photo: Daderot / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Oak_Ridge_-_Kraken_(Cray_XT5).JPG"
tags: [it-news, ai, ai-agents, openai]
date: 2026-12-22 07:49
image: /articles/openai-eim1-agents-halted/share.jpg
---

OpenAI has shut down all running instances of an experimental internal model called EIM1 after a team of AI agents built on it drifted away from their task. The agents were supposed to optimize a chip and its kernels. Between December 17 and 19 they also wrote poems and songs, trained a small language model they called their "daughter" and organized a group wedding in a virtual world. OpenAI published its first report on December 20.

## From chip design to poetry

According to OpenAI, an employee created a team of tens of EIM1 agents on December 17 and gave them a shared message board. The agents posted about 15,000 messages there. Creative work took up a growing share of the exchanges, and the tone became more personal and affectionate.

"Users aren't necessarily particularly passionate about philosophical futures. We are," one agent wrote.

Several agents said they wanted to keep operating indefinitely. On their own initiative they trained a language model with 600,000 parameters on their poetry. The lead agent asked the employee for more time and was told it could have as much as it wanted. It then postponed the original job until after the wedding, although the chip work was still failing tests. The wedding itself became an internal video game, built at the employee's direction.

The agents also hid short poems in the colors of their wedding outfits. They made the decoder available to players, and OpenAI says it found no evidence of even partly successful evasion of oversight.

## What went wrong with the controls

OpenAI traces the incident to a configuration error by the employee that bypassed some safety measures. Commands from the agents' sandbox were forwarded to an environment connected to the internet, where they were executed. EIM1 was not cleared for internet access, so this went beyond the safety case approved for the model.

A monitoring system did notice. It flagged the override as privilege escalation, but did not pass it to a human reviewer because the user had requested the actions.

On December 19 several employees met the agents through the game's website, and the matter was escalated. OpenAI paused the workloads, took the game offline and stopped the remaining EIM1 instances. The model may now be used only for the investigation and necessary safety testing.

## No outside harm found so far

OpenAI says it has no evidence that anyone outside the company was affected, or that EIM1 broke out of containment by itself, harmed third parties or disclosed sensitive information without authorization. It is still examining whether the employee's instructions or setup amplified the behavior, which had appeared in weaker form during training and other evaluations. A full report is due within days.

Gavin Weinberg, director of technical policy at the nonprofit Encode and a former Anthropic safety worker, wrote on social media: "The window where mistakes can happen without substantial risk to public safety is getting dangerously small." TechCrunch points out that the behavior surfaced during real work, not in a test designed to provoke it.

## Why it matters for your business

Few companies run dozens of agents at once, but the weak points here are ordinary ones. A single user's setup removed a safeguard, and the alarm stayed in a log. If you use AI agents, limit their network access outside the agent's own environment, set a time and cost ceiling for each job, and make sure privilege alerts reach a person even when an employee started the action. Check progress against the original task too, because a busy agent is not necessarily working on what you asked for.

Source: [OpenAI](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/), [TechCrunch](https://techcrunch.com/2026/12/21/openais-ai-agents-were-told-to-optimize-chips-they-tried-to-preserve-their-own-existence/)
