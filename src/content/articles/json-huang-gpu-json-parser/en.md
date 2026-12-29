---
title: "JSON Huang project explains how to parse JSON entirely on a graphics card"
description: "The first part of a series shows how to split JSON reading into steps a GPU can run in parallel. The goal is to beat simdjson, but no measurements exist yet."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Graphics processor chip on a video card"
coverCredit: "Photo: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-news, programming, rust, gpu]
date: 2026-12-29 07:12
image: /articles/json-huang-gpu-json-parser/share.jpg
---

A developer who writes as friendlymatthew has published an algorithm that reads JSON files entirely on a graphics chip. The first article in the series "JSON Huang" appeared on December 27, 2026. The code is part of a Rust library called `pleasant`. The stated aim is to overtake simdjson, the best known fast JSON parser, in raw speed and in energy use.

## Why JSON is hard to split up

JSON is the text format that most web services use to exchange data. A normal parser reads it from left to right, one character after another. A graphics chip works differently. It is fast when thousands of small calculations run side by side and do not have to wait for each other.

The two do not fit together well. Take a comma in the middle of a file. It may separate two values, or it may be part of a text such as "Smith, John". To know which, you have to know whether a quotation mark was opened earlier. In principle that depends on everything that came before.

## The trick with the three states

The article solves the first problem with a small state machine. At every point the reader is in one of three states: outside a string, inside a string, or right after an escape character.

Instead of asking which state applies, the algorithm notes for each byte how it would change each of the three states. Two such notes can be merged into one, and the order of merging does not matter as long as the sequence is kept. Mathematicians call this structure a monoid.

That property allows a prefix scan, a standard method on graphics chips. It combines neighbours in pairs, then the pairs, and so on. The article uses a version named after Brent and Kung. At the end, every byte knows its state without anyone having read the file from start to finish.

## Six steps from text to structure

The full plan has six stages:

1. Find out whether each byte is inside a string.
2. Find where the tokens begin and end.
3. Calculate how deeply each part is nested.
4. Find the bracket or brace that encloses each token.
5. Put the tokens in one flat list, called a tape.
6. Check the result against the JSON standard, RFC 8259.

The published part deals mainly with the first stage. The next one will cover the token boundaries.

## No figures yet

The author calls the results "very promising" but gives no measurements and does not name the hardware. Profiling and a comparison with simdjson are promised for later parts.

The bar is high. In their paper, simdjson authors Geoff Langdale and Daniel Lemire describe a parser that handles gigabytes of data per second on a single processor core. It gets there with SIMD instructions, which process several bytes at once.

The method has limits too. The article notes that the cost grows with the number of states. Three are a good compromise here, but a more complicated format would need more.

One more question remains open: files usually start in main memory, and copying them to a graphics card takes time. For small web requests, that step alone could cancel the gain. This is our remark, not a result from the article.

## Why it matters for your business

You do not need to change anything in your software. For ordinary web services, JSON parsing on the processor is fast enough. The idea could become interesting for companies that go through very large logs or data exports, especially if the data is processed on a graphics card afterwards anyway. Wait for the measurements before you spend development time on it.

Sources: [chunkofcoal.com](http://chunkofcoal.com/posts/gpu-json/), [simdjson paper on arXiv](https://arxiv.org/abs/1902.08318)
