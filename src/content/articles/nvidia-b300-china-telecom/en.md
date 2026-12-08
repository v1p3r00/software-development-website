---
title: "Security firm finds Nvidia B300 GPUs inside China Telecom"
description: "Lava says 32 Blackwell Ultra chips run in the network despite US export controls."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Nvidia headquarters in Santa Clara, California"
coverCredit: "Photo: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-news, hardware, chips, regulation]
date: 2026-10-23 23:15
---

Israeli security firm Lava has found 32 Nvidia Blackwell Ultra B300 GPUs running inside the network of China Telecom, the state-owned Chinese operator. The B300 is among Nvidia's most powerful AI chips and falls under strict US export controls. The Information first reported the discovery, and Wccftech and Tom's Hardware followed on 23 October 2026.

## How the chips were found

Lava did not need physical access. The chips were identified remotely through Nvidia's Data Center GPU Manager (DCGM) Exporter, a monitoring tool that reports the status of GPUs in a data center. On this network the tool was reachable over the open internet without a password. That exposed details of the hardware, including the GPU model. The physical location of the units could not be determined.

## Why it matters

Under US rules, the B300 can only be sold to approved customers who commit to preventing the chips from being passed on to embargoed parties. China is one of the countries the controls target. The presence of the chips in a state-owned Chinese network therefore points to smuggling or diversion somewhere in the supply chain. Wccftech notes that large Chinese companies such as ByteDance, Alibaba and Tencent have reportedly turned to Nvidia's RTX PRO 5500, a card that can be sold legally, for AI inference because of the same controls.

## The hardware

According to Wccftech, the B300 carries 288 GB of HBM3E memory in eight 12-high stacks, with 8 TB/s of memory bandwidth over an 8,192-bit interface. It offers up to 50% more memory and FP4 compute than earlier Blackwell parts. Chips like these are used to train and run large AI models.

## Nvidia's response

An Nvidia spokesperson told Tom's Hardware that smuggled GPUs are "a drop in the bucket" compared with China's existing stock. Nvidia said diverted US products make up less than 0.5% of deployed inventory.

## The wider picture

Thirty-two GPUs is a small number for a large AI cluster, but the find matters for two reasons. It is concrete evidence that export-controlled chips reach Chinese state-owned companies despite the rules. It also shows how a simple security mistake, an internet-facing monitoring tool without a password, can reveal sensitive infrastructure. US lawmakers have proposed location verification for advanced AI chips, and cases like this one are likely to be used in that debate.

Also reported by: [Tom's Hardware](https://www.tomshardware.com/tech-industry/data-centers/illegal-nvidia-blackwell-ultra-b300-gpus-found-inside-state-owned-china-telecoms-network-nvidia-says-chip-smuggling-a-drop-in-the-bucket-insists-smuggling-remains-a-nonfactor)

Source: [Wccftech](https://wccftech.com/nvidia-b300-blackwell-gpus-discovered-china-telecom/), 23 October 2026
