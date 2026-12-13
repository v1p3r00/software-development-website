---
title: "Deleted Baidu GitHub comments point to a 6,144-GPU Nvidia B300 training cluster"
description: "PaddlePaddle bug reports mentioned a 768-node \"B30Z\" cluster tied to Nvidia's Blackwell Ultra. The strings were removed, but GitHub's edit history kept them."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Cluster of GPU computing nodes linked by cables"
coverCredit: "Photo: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-news, hardware, nvidia, ai]
date: 2026-12-13 07:42
image: /articles/baidu-b300-cluster-github-leak/share.jpg
---

A routine bug report in Baidu's open-source PaddlePaddle repositories on GitHub appears to have revealed that the Chinese tech company runs AI training on a cluster of Nvidia Blackwell Ultra B300-class GPUs. According to a Wccftech report published on Saturday, 12 December, contributors referred to a "768-node B30Z" cluster, which would amount to 6,144 accelerators. The references were scrubbed within minutes, but GitHub's public edit history preserved them.

Neither Baidu nor Nvidia had commented when Wccftech published its story.

## How the cluster surfaced

The trail starts with a Baidu engineer troubleshooting recurring crashes across a batch of 64 GPUs during training of ERNIE-5.5-Omni-Flash, one of the company's ERNIE models. In the discussion on GitHub, a contributor mentioned a larger setup described as a "768-node B30Z" cluster.

On its own, "B30Z" is an internal-sounding label. In other pull requests, however, it appeared next to the CUDA build target sm_103, which corresponds to Compute Capability 10.3. According to Wccftech, Nvidia's documentation ties sm_103 only to Blackwell Ultra GPUs, specifically the B300 and GB300.

Counting eight GPUs per node, as Wccftech does, 768 nodes works out to 6,144 B300-class accelerators.

The strings were removed from the GitHub threads within three minutes of each other. The edits did not erase the original text, which remained visible in GitHub's edit history. That history also included server hostnames containing "tjdm". Observers on X speculated that this could refer to a data center in Tianjin, China.

## What the logs do and do not prove

Wccftech is careful about the limits of the evidence. The repeated references to B30Z and sm_103 show that Baidu's software is being optimized and compiled for Blackwell Ultra hardware, and that the company is working with large multi-node clusters for frontier-scale model training. The rapid cleanup suggests the disclosure was accidental.

The logs do not prove that Baidu owns 6,144 of these chips, or that they are located in mainland China. Chinese companies can reach restricted Nvidia hardware by renting compute from cloud providers in Southeast Asia or the Middle East. The "tjdm" link to Tianjin is circumstantial. The exact size, ownership and regulatory status of the cluster remain unconfirmed.

## Export controls in the background

The report lands in the middle of a long dispute over access to advanced chips. The United States restricts the export of Nvidia's top data center GPUs to China and has been trying to close routes through third countries. Wccftech's linked coverage mentions efforts involving Singapore, Brazil, Indonesia, Malaysia and Thailand.

At the same time, China's domestic chip industry is growing. Wccftech cites reports that Huawei is on pace for its first year with 1 trillion yuan in revenue, about 140 billion dollars, driven by demand for its Ascend AI chips. Ascend shipments reportedly passed one million units in 2026, and according to the same reports, supply rather than demand is now Huawei's main bottleneck.

The Wccftech author reads the Baidu leak as a sign of a dual strategy among Chinese AI companies: building up domestic hardware to reduce geopolitical risk while using whatever Nvidia compute is available to stay competitive.

## Why it matters for your business

For engineering teams, the episode is a lesson in how much public repositories can reveal. Build targets, hostnames and cluster sizes in bug reports can expose infrastructure details that a company would never publish.

- Treat issue trackers and pull requests on public repositories as public documents.
- Remember that editing or deleting a comment on GitHub does not remove the earlier version from the edit history.
- Add internal hostnames and hardware codenames to secret scanning or review rules for open-source contributions.

Source: [Wccftech](https://wccftech.com/a-routine-baidu-bug-report-just-exposed-its-hidden-stash-of-6144-nvidia-b300-gpus-scrubbed-within-3-minutes-but-still-caught/)
