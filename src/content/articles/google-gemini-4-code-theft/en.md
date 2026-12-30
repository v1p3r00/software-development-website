---
title: "Google says an intruder copied code of two Gemini 4 models from a test environment"
description: "The break-in took place on December 24 and 25 through a flaw involving an employee credential. Google sees no sign that customer data was reached."
cover: "/images/library/lib-co-google-hq/cover.webp"
coverAlt: "Google headquarters in Mountain View, California"
coverCredit: "Photo: Asoundd / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Googleplex_HQ_(cropped).jpg"
tags: [it-news, ai, security]
date: 2026-12-30 07:49
image: /articles/google-gemini-4-code-theft/share.jpg
---

An attacker broke into a Google cloud testing environment on December 24 and 25, 2026, and obtained copies of code from two of the company's AI models, Gemini 4 Hydrogen and Gemini 4 Carbon. Google disclosed the incident on December 29 in a blog post, and its parent company Alphabet reported it in a filing to the US stock market regulator.

The blog post is signed by Heather Adkins, vice president of security engineering, and Chris Betz, chief information security officer of Google Cloud.

## What Google has confirmed

The attacker used a vulnerability involving an employee credential, meaning data that identifies a member of staff to a system. Google has not explained the flaw in more detail. The environment was separate from other systems and was used for testing Gemini models. Security teams have blocked the attacker's access.

According to the company:

- there are no signs that the models were tampered with
- there are no signs that an insider was involved
- there are no signs of unauthorized access to customer, user or training data
- nothing indicates that the attacker reached other models, including unreleased ones
- products and operations are running normally

Google says it is working with law enforcement to identify the attacker. It has not named a suspect.

## What is still open

Google speaks only of "code". According to a Ynet summary of a Financial Times report, the company did not confirm whether the attacker also got the weights of the models. Weights are the billions of numbers in which a model stores what it has learned. Code describes how a model is built and run, while the weights hold its abilities.

The difference matters. A person familiar with the incident told the Financial Times that recreating the models from the stolen code would be difficult. A former senior British security official warned that someone who has the weights could remove a model's safety limits.

## The FBI and the suspects

The Financial Times reported that the FBI is investigating and that Google reported the breach to the bureau. The FBI declined to confirm or deny this.

Cynthia Kaiser, a former senior official in the FBI's cyber division, told the newspaper that China or Russia would be the most likely recipients of the code. That is an expert's opinion. No evidence about the attacker's identity has been made public.

## A wider pattern

Google says it has seen attempts to access, copy or "distill" AI models at its own systems and at other AI companies. Distilling means asking a model a huge number of questions and training a cheaper copy on the answers. Google says it responds with automatic detection, fast account blocking and layered controls, and that it will share what it learns with partners.

## Why it matters for your business

If you use Gemini or Google Cloud, Google's statement does not ask you to do anything. There is no reported access to customer data. Follow the company's notices in case this changes.

The way in is the useful lesson, because it involved one employee credential and a test system. Three steps help companies of any size:

- **Turn on phishing-resistant sign-in.** Use passkeys or security keys for administrators first, then for everyone.
- **Treat test systems as real ones.** Do not keep production code, customer data or permanent access keys there without the same protection.
- **Watch the holidays.** This break-in happened at Christmas. Make sure that alerts reach a person who can act, also on days off.

It is also worth listing the access keys your team has created and deleting those nobody uses.

Source: [Google](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/), [Gizmodo](https://gizmodo.com/two-of-googles-most-powerful-ai-models-were-hacked-over-christmas-2000858369), [Ynet](https://www.ynetnews.com/business/article/b1xwl5wmxg)
