---
title: "Google releases MedGemma 2, an open health AI model that runs offline"
description: "The Gemma 4-based model comes in server and edge sizes."
cover: "/images/library/lib-science-lab-2/cover.webp"
coverAlt: "Historic photo of a laboratory from the Fortepan archive"
coverCredit: "Photo: FOTO:Fortepan — ID 870: Adományozó/Donor: UVATERV. / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Laboratory_Fortepan_870.jpg"
tags: [ai-news, science]
date: 2026-12-14 00:00
---

Google has released MedGemma 2, a new version of its open AI models for health and medical developers. The models were announced on the Google Research blog on 3 December. They are built on Gemma 4 and come in two sizes, one for hospital servers and one small enough to run offline on a phone.

## Two sizes

The larger model, MedGemma 2 26B, is a mixture-of-experts model with 26 billion parameters in total, of which about 4 billion are active for each token. At 16-bit precision it needs about 58 GB of memory and a single GPU with at least 80 GB, such as an H100, A100 or RTX PRO 6000. Google sees it running on hospital servers, in a private cloud or on local machines.

The smaller E4B model has an effective size of 4 billion parameters. At 16-bit it needs about 18 GB and runs on a 24 GB GPU or a MacBook Pro with at least 24 GB of memory. A compressed 4 and 8-bit version takes about 4 to 5 GB and runs through LiteRT-LM on Android and iOS phones, tablets and desktops. Google names the Pixel 11 Pro and Samsung Galaxy S26 as examples. That makes offline use possible, so patient data does not have to leave the device.

## What it can do

Both models accept images and text and answer in text. They handle 2D medical images, clinical audio, text and FHIR health records. New in this version is agent-style work: the models can call tools to reach electronic health records and imaging systems, write Python code for clinical calculations and cite the sources they were given.

Google reports gains over plain Gemma 4. On MedCalc-Bench-Verified, a test of medical calculations, the E4B model improved by 56% and the 26B model by 10%. On AgentEHR the 26B model improved its F1 score by 31%, and the E4B model more than 2.5 times.

## Availability and limits

The models are on Hugging Face and in Google Cloud's Model Garden, and work with Transformers, vLLM, Ollama, Unsloth, llama.cpp and MLX. Use is governed by Google's Health AI Developer Foundations terms.

Google stresses that MedGemma 2 is "not intended to directly inform clinical diagnosis, patient management decisions, treatment recommendations". Developers must validate and adapt it for each use. The first MedGemma, released in 2025, has passed 10 million downloads and more than 1,000 derived models, according to Google.

Source: [Google Research](https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/), 3 December 2026
