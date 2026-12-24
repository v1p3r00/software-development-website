---
title: "Claude Opus 5.6 requires 30-day data retention by default, requests without it can fail"
description: "Customers with zero data retention need to check whether they qualify for an exception. Developers also criticize a block on AI pretraining research."
cover: "/images/library/lib-business-office/cover.webp"
coverAlt: "Open-plan office with people at their desks"
coverCredit: "Photo: VeronicaTherese / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:OpenPlanRedBalloon1.jpg"
tags: [it-news, ai, privacy]
date: 2026-12-24 07:40
image: /articles/claude-opus-5-6-data-retention/share.jpg
---

Anthropic's Claude Opus 5.6 "requires data retention by default," the company says in its changelog of December 21. According to the documentation, requests to the model are stored for 30 days. Companies that have a zero data retention agreement and do not qualify to use it with this model get an error until they turn retention on.

## Who is affected

The rule applies whether a customer uses the model directly from Anthropic or through a cloud provider. A company that uses the Claude API with standard settings already meets the requirement and does not need to change anything.

The change matters most to organizations that agreed with Anthropic that their requests would not be stored. This is a common wish in fields with sensitive data. For them, switching from an older model to Opus 5.6 is more than a change of name in the code.

The documentation lists Opus 5.6 among the "Covered Models," together with the Claude Fable and Claude Mythos families. Sonnet 5.6, which was released on the same day, is not on that list.

## What happens to the data

Anthropic says retained data is never used to train models without the customer's express permission. On Amazon Bedrock and on Google Cloud's Agent Platform, the retained data stays within the cloud provider's environment.

There is a separate rule for flagged content. Conversations or sessions marked by the safety systems may be kept for up to two years, even for customers with zero data retention.

## Three ways to use the model

- Turn on 30-day retention for one workspace. It then applies to all models used in that workspace, while other workspaces keep zero retention.
- Ask Anthropic for confirmation that you qualify to use Opus 5.6 with zero retention. Companies that build it into a product for their own customers must also accept separate terms.
- Apply through the Verification Portal if you have no account team. Approval is not guaranteed, and coverage starts only after it is granted.

Without the right setting, the API returns error 400 with a message that data retention must be enabled.

## Criticism of the research block

A second limit has drawn louder criticism. Opus 5.6 passes work on pretraining large language models to the older Opus 5.5. This includes questions about training data, model architecture and scaling. Anthropic expects it to affect fewer than 0.1 percent of sessions and says fine-tuning and traditional machine learning should not be caught.

Hugging Face CEO Clément Delangue called it "a very bad decision that makes the world much more unsafe," SiliconANGLE reports. Many developers described it as anticompetitive, and some pointed out that Anthropic's own researchers are exempt.

Developer Simon Willison wrote that the company may be "pulling up the ladder behind them." Willison also notes that a software license that excludes Anthropic has appeared in about 11,000 code repositories.

Anthropic acknowledged the criticism but still believes the block "is the right call." The company is concerned about methods that produce more powerful models from the same computing capacity. It also refers to its decision to delay its own next major pretraining run by at least six weeks.

## What is still unclear

The changelog does not explain why this model needs retention when Sonnet 5.6 does not. The documentation does not publish a full list of criteria for approval either, so companies have to ask.

## Why it matters for your business

Before you switch to Opus 5.6, find out which retention setting your organization has. You can see it in the Claude Console on the Data retention page. Test one request in a separate workspace, so a failed call does not stop a live service.

If you process personal data, check whether your privacy notice and customer contracts promise that nothing is stored by the AI provider. If they do, either stay with a model that works with zero retention or update the documents first. Users of a product built on Claude should ask its maker which model it runs on and how long requests are kept.

Sources: [Claude changelog](https://claude.com/changelog/claude-opus-5-6-data-retention), [Claude Platform Docs](https://platform.claude.com/docs/en/build-with-claude/zero-data-retention), [SiliconANGLE](https://siliconangle.com/2026/12/21/anthropic-ships-claude-opus-5-6-and-sonnet-5-6-amid-backlash-over-its-pretraining-block/), [Simon Willison](https://simonwillison.net/2026/Dec/21/claude-5-6/)
