---
title: "Hobby developer gets a 155,000-parameter language model talking on a Casio calculator"
description: "USTM-1 takes up about 98 KB and chats in English on a Casio fx-9750GIII at 1.1 tokens per second. The model and its training data are open."
cover: "/images/library/lib-hw-motherboard/cover.webp"
coverAlt: "Close-up of a computer motherboard"
coverCredit: "Photo: Lenharth Systems / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Computer_Motherboard_Closeup.jpg"
tags: [it-news, maker, ai]
date: 2026-12-24 07:02
image: /articles/llm-on-casio-calculator/share.jpg
---

A hobby project has put a small language model on a Casio fx-9750GIII graphing calculator. The model is called USTM-1, has 155,000 parameters and holds simple conversations in English on the calculator's monochrome screen. Wccftech reported on it on December 22, based on a post in the Reddit community r/LocalLLaMA.

## How it fits into a calculator

The developer, who uses the name u/Mingay_cat, designed the model for devices with 128 KB of memory, or even 64 KB. The weights and the tokenizer, which splits text into pieces the model can process, take up about 98 KB together.

That is possible because the numbers inside the model are stored in a compact format called MXFP4. This is a form of quantization, which means that each value is kept with less precision so it needs less space.

Training did not need a data center either. The developer used 300 million tokens of text and an AMD Radeon 760M, a graphics unit built into a processor.

## What it can do

USTM-1 can keep a conversation going over several turns. It answers in the style of a "tsundere," a character type from Japanese anime that is cold on the outside and kind underneath.

The bottleneck is speed. The calculator produces about 1.1 tokens per second, so an answer of 20 tokens takes around 18 seconds.

Do not expect knowledge or reliable facts from a model of this size. The article presents it as a demonstration of what fits in very little memory.

## Open for others to try

The weights and the training data are published on [Hugging Face](https://huggingface.co/Mingay/USTM-1) and [GitHub](https://github.com/Mingaycat/USTM-1). Owners of a Casio fx-GIII calculator can download a finished file in .g1a format. Other devices need their own version of the program that runs the model.

According to the article, the same approach could suit ESP32 microcontrollers or smart printers.

## What comes next

The developer says the training is not fully optimized yet and is planning a second version. It will be larger, but should still fit into 512 KB of storage and 128 KB of working memory. No date has been given.

## What it means for you

If you have a compatible Casio calculator, this is a fun experiment. Back up your own programs and data first, and remember that you are installing software from a hobby developer. Do not take a modified calculator into an exam without checking the rules.

If you build your own electronics, the more useful part is the published code and data. They show how to shrink a model for a cheap chip that works without the internet. For a real product, a small model trained for one narrow task, such as recognizing a few commands, will usually be more useful than a chatbot.

Source: [Wccftech](https://wccftech.com/155k-parameter-llm-runs-on-casio-calculator/)
