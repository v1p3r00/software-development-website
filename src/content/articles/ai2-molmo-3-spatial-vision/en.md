---
title: "Ai2's Molmo 3 gives an open vision model a sense of 3D space"
description: "The open vision-language models estimate distance, surface orientation and matches between views."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Cluster of GPU computing nodes linked by cables"
coverCredit: "Photo: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [ai-news, ai-models]
date: 2026-12-18 08:00
---

The Allen Institute for AI (Ai2) released Molmo 3 on 3 December, a family of open vision-language models trained to understand 3D space. Besides describing images and video, the models can estimate how far away an object is, which way a surface faces, and where the same point appears in photos taken from different angles.

## Two sizes, everything open

Molmo 3 comes in 4 billion and 8 billion parameter versions. Ai2 published the weights, the training data, the code on GitHub and a technical report, and the models can be tried in the Ai2 Playground. It is the last of four releases in Ai2's "Beyond the Model" package.

Training ran in two stages, first image skills, then video, multi-image and new geometry and robotics data. In total the models saw 22.32 million unique training examples. Ai2 built 11 new datasets for this, including DepthPoints, NormPoints and MultiViewPoints. To check labels, the team drew on more than 30 source datasets from depth cameras, LiDAR, stereo video and simulation. Accepted surface orientation labels had a median error of 0.79 degrees against laser scans.

## What it can do

The models can point at objects, draw segmentation masks without a separate segmentation model, place 3D bounding boxes from a text description and take depth maps as input. They can also say that something is not in the picture instead of guessing.

## Benchmark results

On Depth-Eval, which covers 17 datasets, the 8B model scored 83.0 against 62.0 for Google's Gemini 4 Argon. On Distance-Eval it reached 76.0 percent, and the 4B model 77.3 percent, against 58.3 for Gemini 4 Argon and 55.2 for GPT-6 Astra. On a 3D multi-view pointing test the 8B model scored 66.6, while the best closed model, GPT-6 Astra, scored 12.3. Surface orientation results beat Metric3D v2, a specialised tool, at 74.7 against 72.4 percent.

Molmo 3 does not win everywhere. On CrossPoint matching Gemini 4 Argon scored 92.2 percent against 90.1, and Meta's SAM 3 is still better at segmentation on SACo/Gold.

## Robots

Ai2 also used the 4B model as the base of a robot control policy. It scored 98.2 percent on the LIBERO benchmark and 28.7 percent on the hard RoboTwin 2.0 tasks, against 16.3 percent for a Qwen3.5-4B base. General image and video skills stayed close to Molmo 2, with a small drop on long videos.

Source: [Hugging Face](https://huggingface.co/blog/allenai/molmo3), 3 December 2026
