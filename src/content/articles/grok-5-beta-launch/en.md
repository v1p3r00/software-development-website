---
title: "SpaceX opens the Grok 5 beta to Ultra subscribers and halves the API price for testing"
description: "The new model scores 60 on an independent index, up from 34 for Grok 4.7. It trails Claude Opus 5.6 and GPT-6.3 Astra but costs less per task, SpaceX says."
cover: "/images/library/lib-co-spacex/cover.webp"
coverAlt: "Falcon 9 rocket lifting off"
coverCredit: "Photo: SpaceX / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:SES-10_Launch_-_world%27s_first_reflight_of_an_orbital_class_rocket_(33361035200).jpg"
tags: [it-news, ai]
date: 2027-01-01 07:47
image: /articles/grok-5-beta-launch/share.jpg
---

SpaceX released the beta of Grok 5 on December 31, 2026. The company's AI unit, SpaceX Super Intelligence, calls it "Our new frontier model for coding and knowledge work." Ultra subscribers already have access, 9to5Mac reports. Everyone else can apply on the Grok website.

## Where it stands against rivals

On the Artificial Analysis Intelligence Index, a combined score built from many tests, Grok 5 Beta reaches 60 points. Its predecessor, Grok 4.7, had 34. The order at the top, based on the figures in the two sources, looks like this:

- Claude Opus 5.6: 65
- GPT-6.3 Astra: 61
- Grok 5 Beta: 60
- Gemini 4 Neon: 59

So the new model catches up with the leading group without taking first place. SpaceX also published 67.5% on CodeBench 4.1, 67.7% on Terminal-Bench 4.1 and 85.0% on SWE-Marathon v1.2, which are all programming tests. These figures come from the company's own announcement.

One result comes from an internal test on spacecraft guidance, navigation and control. SpaceX says Grok 5 Beta scored 94.8%, compared with 33.1% for Grok 4.7 High, and used fewer tokens. Outsiders cannot easily check an internal test.

## The price is the main argument

The standard API price is $2 per million input tokens and $6 per million output tokens. Cached input costs $0.20 per million. A token is a short piece of text, often part of a word. During the beta, API use is half price.

SpaceX says an average CodeBench 4.1 task costs $4.27 with Grok 5 Beta and $15.62 with Opus 5.6. Very long inputs are the exception. After the beta, using the context window of 1 million tokens will cost three times the standard price.

For people who want the chat product, Ultra costs $200 a month on Grok.com. 9to5Mac points out that the US App Store lists the monthly X Ultra subscription at $259.99 in the Grok Build app, so signing up on the web saves almost $60 a month.

## How it was built

The company gives unusually specific training data. Grok 5 has 1.8 trillion parameters, which are the adjustable values inside a model. It was trained on 100 trillion tokens with 220,000 NVIDIA GPUs over 11 days. A new in-house system for running the model is said to serve five times more tokens per GPU than with Grok 4.7.

In Grok Bot, early tests show a full exchange running about 25% to 40% faster, and the first reply arriving about 60% sooner.

On safety, SpaceX reports that the beta gave harmful answers in 0.80% of its self-harm tests, down from 1.05% with Grok 4.7. In its tests of long conversations designed to break the rules, the rate fell from 0.65% to zero. These are also the company's own measurements.

## What comes next

Beta testers can use the model in Grok Build, the coding tool formerly known as Cursor. SpaceX also published a browser model of Manhattan with more than 45,000 buildings as a demonstration, and it opens without beta access. The two sources give no date for the final version.

## Why it matters for your business

- **Test with your own tasks.** A difference of a few index points says little about your invoices, code or customer emails. Take 20 real examples and compare the answers.
- **Calculate with the full price.** The 50% discount ends with the beta. Plan your budget with $2 and $6, and check whether you need the more expensive long context.
- **Keep the option to switch.** Prices and rankings change quickly. If your software can call more than one model, you can move when a better offer appears.
- **Do not put a beta into production alone.** Behavior can change before the final release, so keep a proven model as a fallback.

Source: [SpaceX Super Intelligence](https://spacexsi.com/news/grok-5), [9to5Mac](https://9to5mac.com/2026/12/31/grok-5-beta-access/)
