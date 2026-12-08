---
title: "Mistral's Crashtral model predicts car crash damage in seconds"
description: "The physics foundation model is in early preview. Open weights are planned for January 2027."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Aisle between server racks in a data center"
coverCredit: "Photo: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [ai-news, ai-models]
date: 2026-12-18 20:00
---

Mistral AI has released Mistral Crash Dynamics, nicknamed Crashtral, its first physics foundation model. It predicts how a vehicle deforms in a frontal crash, with structural deformation accurate to the millimetre, and gives results in seconds. The French company presents it as part of its Forged family of models.

## Seconds instead of hours

Car makers normally test crash behaviour with finite element analysis (FEA), computer simulations that split a car into millions of small pieces. A single run can take hours, and the most detailed ones up to 24 hours. Crashtral was pre-trained on 40,000 full-vehicle crash simulations covering eight vehicle designs. It comes in three sizes, with 29 million, 358 million and 1.5 billion parameters, and the largest is the most accurate.

The model is a transformer that compresses a vehicle mesh of millions of points into a few thousand tokens, with special tokens for welds and joints. It outputs how each point moves, plus stress and plastic strain in each deformable part, every 5 milliseconds. It can handle production car meshes with more than 20 million points, and a single Nvidia H200 chip can fine-tune it on a 30-million-point mesh.

## Results

On a truck it had never seen, Crashtral needed 44 simulations to reach the target accuracy, compared with 108 for the best model trained on a single vehicle. On a mesh five times finer than its training data, it needed at least 18 times fewer simulations than training from scratch. The 1.5 billion parameter version beat eight specialist models, each trained on one vehicle, by 2.7 percent on displacement and 4.8 percent on plastic strain. On measures of what happens to people inside the car, its errors were 14 to 23 percent lower than the best baseline.

## Partners and availability

Stellantis is testing the model against its own crash data, and the Indian IT company TCS is exploring a collaboration. "Trust in AI is built through rigorous validation by engineers," said Guglielmo Caviasso, a vice president at Stellantis. Crashtral is an early preview. Mistral plans to publish open weights on Hugging Face in January 2027, and the paper is on arXiv as 2612.04257.

Source: [Mistral AI](https://mistral.ai/news/mistral-crash-dynamics), 3 December 2026
