---
title: "Google DeepMind open-sources CellGemma to predict how cells react to drugs"
description: "The model is built on Gemma 4 E4B and runs on a single workstation GPU."
cover: "/images/library/lib-science-lab/cover.webp"
coverAlt: "Modern biochemistry laboratory"
coverCredit: "Photo: Masur / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Biochemistry_laboratory_MPI-CBG-panorama.JPG"
tags: [ai-news, science]
date: 2026-12-17 12:00
---

Google DeepMind has released CellGemma, an open AI model that predicts how human cells respond to drugs and other treatments. It was announced on 1 December by Shekoofeh Azizi and Joelle Barral of Google DeepMind and is available under the Apache 2.0 licence on Hugging Face, Google Colab and Google AI Studio.

## Small enough for one GPU

CellGemma is built on Gemma 4 E4B, one of Google's small open models. DeepMind says it is about one-sixth the size of the 27-billion-parameter cell model Google released the year before, and it runs on a single workstation GPU without a cloud cluster. That matters for university labs and small biotech companies that do not have large computing budgets.

## How it works

The model was trained on more than 564 million cell states. It represents each cell as a "cell sentence," a list of genes ordered by activity. Each of nearly 20,000 human genes has its own token. Drugs are paired with their molecular structure, and genetic and cytokine targets with protein networks. Given a cell and a treatment, the model returns a short list of genes that move up or down compared with the average response.

It can predict responses to small-molecule drugs, cytokines, CRISPR gene edits and real treatments recorded in patient tumour data, and it can model combinations of genetic changes.

## Results

According to DeepMind, CellGemma captures nearly 50 percent more biological signal than a simple statistical average, and it was the only model in the study to beat that average across all 32 benchmark evaluations.

The team also tested a prediction in the lab. Using more than a million virtual simulations, it screened nearly 20,000 genes and 15,000 drugs for ways to raise the level of a protein called GPNMB on cancer cells. In thyroid cancer cell lines, several of the drugs it ranked highly did increase GPNMB. Tumour cells treated with them were then killed by CAR T cells targeting GPNMB, which failed against untreated cells. This was a lab experiment, not a clinical result.

## What comes next

DeepMind published a preprint, "Predicting Transcriptional Responses to Diverse Perturbations with CellGemma," and invites research teams to apply for collaboration. Predictions like these could help labs decide which experiments to run first, but they still need checking in real cells and, eventually, in patients.

Source: [Google](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/), 1 December 2026
