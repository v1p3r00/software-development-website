---
title: "Claude 5.6 can miss a JSON schema in rare cases, and Anthropic may bill for the failed reply"
description: "Anthropic's documentation now describes a stop reason for schema failures on models later than Claude 5.5. Developers should check it before parsing."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Classic IBM Model M mechanical keyboard"
coverCredit: "Photo: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-news, ai, programming]
date: 2026-12-24 07:16
image: /articles/claude-5-6-structured-outputs/share.jpg
---

Developers who use Claude 5.6 to produce JSON should check one more thing in every response. Anthropic's documentation for Structured Outputs says that in rare cases a reply might not match the requested schema. Notebookcheck reported the change on December 22 and described it as the end of guaranteed JSON.

Structured Outputs is the API feature that makes the model answer in a fixed format, so that a program can read the answer without extra work.

## What the documentation says

The feature still exists and its purpose is the same. The page says that Claude returns JSON that follows the schema. It then adds the exception: "In rare cases, a response might not match your schema. On models later than Claude 5.5, a stop reason can tell you when."

The stop reason is a field in the API response that shows why the model stopped writing. Anthropic advises developers to check it before they parse the output. A refusal or the token limit can also end a response early.

On cost, the wording is short. "You might be billed" in the rare case when Claude is not able to match the schema. The page does not say how often this happens.

## What Notebookcheck adds

Notebookcheck goes into more detail. We did not find the following points on the main documentation page, so treat them as the site's reading:

- the direct API reports such a request as successful and marks it with `schema_enforcement_failed`
- an application may receive empty or partial JSON, or a missing tool call
- the official SDKs do not retry automatically
- Amazon Bedrock returns an error in the same situation
- failed items in a batch job can be labeled as succeeded and are still charged
- Claude 5.5 and earlier models are not affected

The site also mentions changes in the other direction. Later models drop some schema restrictions of Claude 5.5, and the limit for strict tools rises from 20 to 256 per request.

## Other limits worth knowing

The official page lists more details that can break an integration. During a long pause in streaming, the API sends `ping` events that can be 30 seconds apart. Web search works together with JSON output, but the JSON carries no citations. The API does not enforce string lengths, so your own code has to check them.

The older `output_format` field is deprecated. The schema now belongs in `output_config.format`, which needs no beta header.

## Why it matters for your business

If your software uses Claude to read invoices, sort emails or fill in forms, go through this list with your developer before switching to version 5.6:

- The code should check the stop reason before it uses the JSON.
- Your side should validate the content, including required fields and lengths.
- Retries should have an upper limit, so that repeated failures do not run up the bill.
- The idle timeout for streaming should be longer than 30 seconds.
- Failed cases should reach a person instead of disappearing.

These checks are useful with any AI provider. A reply can match the schema perfectly and still contain a wrong amount or name, so important data needs its own control.

Sources: [Notebookcheck](https://www.notebookcheck.net/Anthropic-announces-Claude-5-6-kills-guaranteed-JSON-outputs-and-bills-you-when-it-fails.1485918.0.html), [Claude Platform Docs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)
