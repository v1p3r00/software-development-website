---
title: "Pangram 4.2: AI text detector retrained to catch the newest models"
description: "The company says it now catches 98.23 percent of texts from 12 recent AI models. Hungarian is supported, Slovak is not listed, and legal opinions remain weak."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Engineer working on a 3D model at a computer"
coverCredit: "Photo: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-news, ai, ai-tools]
date: 2026-12-25 07:15
image: /articles/pangram-4-2-ai-detector/share.jpg
---

Pangram Labs has released version 4.2 of its AI text detector, retrained with more text from the latest leading language models. According to the model card dated December 23, the tool recognizes 98.23 percent of documents written by 12 recent AI models. All figures in the card come from the company's own testing.

## What changed from version 4.1

The architecture is the same. Pangram added more synthetic training text from new models and fixed minor bugs. The reason shows in the results for GPT-6.3 Astra. Version 4.1 missed 7.1 percent of that model's texts, and version 4.2 misses 2.2 percent.

The biggest jump came in long creative writing. On a difficult test set, the share of AI texts that slipped through fell from 48 percent to 0.3 percent. Across all 12 models and 126,846 documents, the tool missed 1.77 percent.

## How often it accuses a human

For anyone who checks students, applicants or authors, false alarms matter more than missed texts. Pangram reports these rates:

- 0.0107 percent on one million English web documents written by people, or roughly one in 9,300
- 0.007 percent on a similar collection covering 104 languages
- 0.009 percent on average across 11 types of human writing, down from 0.014 percent in version 4.1

On several collections of essays by people who write English as a second language, the tool made no false accusations.

## Where it is weak

The model card also names the limits. On AI-written legal opinions that were kept out of training, the detector missed 23 percent, its worst result. On texts processed with StealthGPT, a tool that disguises AI writing, it missed 2.7 percent.

Pangram needs at least 50 words of continuous text in full sentences. It is not meant for code, poetry, recipes, math, transcripts or machine translations. The company recommends pasting plain text or uploading a .docx file instead of a PDF, and removing headers and other extra text first.

The list of supported languages includes Hungarian, Czech, Polish and German. Slovak is not on it, although Pangram says the tool can also work in other languages.

## How to read the result

The tool marks each part of a document as human, AI-assisted or AI-generated. A whole document counts as human if at least 90 percent of its characters are judged human, and as AI if at least 80 percent are judged AI. Everything between is labeled mixed. The tool also estimates whether the text went through a so-called humanizer.

Pangram acknowledges that its error rate is not zero and that a false accusation can cause serious harm.

## Why it matters for your business

A detector can help you check articles from freelancers, product reviews or job applications, but its result is a reason to ask questions, not proof.

- Decide first what you allow. Many companies accept AI help with editing but want to know about it.
- Never reject a person or a text based on one score. Ask for drafts, notes or a short conversation.
- Do not run translated texts through the tool, because the company says they are out of scope.
- Check your data protection rules before you upload applications or client documents to an outside service.

If you work with Slovak texts, treat any result with extra caution.

Source: [Pangram Labs](https://www.pangram.com/research/model-card/pangram-4-2)
