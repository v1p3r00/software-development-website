---
title: "Huawei reportedly warns clients future Ascend AI chips may fall back to HBM2E or LPDDR5 memory"
description: "Facing an HBM3E shortage, Huawei has reportedly told customers upcoming Ascend accelerators may use older memory, even as it plans for 2M+ units in 2027."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Graphics processor chip on a video card"
coverCredit: "Photo: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-news, hardware, huawei, ai-chips]
date: 2026-12-19 07:22
image: /articles/huawei-ascend-older-hbm/share.jpg
---

Huawei has warned customers that some of its upcoming Ascend AI accelerators may ship with older or slower memory, such as HBM2, HBM2E or even LPDDR5, because it cannot get enough of the current HBM3E generation, according to a Reuters report from December 18, 2026, as summarized by Wccftech. The warning comes as the Chinese company reportedly plans to roughly double Ascend shipments to more than 2 million units in 2027. Huawei has not publicly confirmed the report.

## A target that memory may not support

According to the report, the figure of over 2 million accelerators for 2027 was given to suppliers as "planning guidance rather than a firm delivery forecast." Even so, it signals how much demand Huawei expects from Chinese AI developers that cannot buy Nvidia's most advanced chips because of US export controls.

Memory is the bottleneck. Modern AI accelerators rely on high bandwidth memory, stacked DRAM placed next to the processor, to feed data fast enough for training and running large models. US rules bar SK Hynix and Samsung, the two leading HBM makers, from selling HBM to China. That leaves Huawei largely dependent on domestic suppliers.

Wccftech cites Morgan Stanley estimates that Chinese memory maker CXMT has started HBM production, but that its HBM3E yield has been around 40 percent since November 2026. At that level, CXMT's output could support about 800,000 accelerators in 2027, well short of a 2 million target.

Chip manufacturing is a second constraint. SMIC, which makes Huawei's AI processors, is limited to a 7 nm class process on older DUV lithography equipment. It reportedly achieves yields above 40 percent on AI chip dies of about 400 square millimetres.

## What older memory would mean

Falling back to HBM2 or HBM2E would mean lower bandwidth per stack than HBM3E. LPDDR5, the memory used in smartphones and laptops, is far cheaper and easier to source, but much slower than any HBM generation. According to Wccftech, LPDDR5 can handle AI inference, the work of running a trained model, but is poorly suited to training large language models.

## Earlier signs of the shortage

The memory squeeze is not new. In November, The Information reported, as covered by The Next Web, that Huawei had told some customers its Ascend 960DT would run largely on Samsung and SK Hynix HBM, and had asked some clients to source memory themselves. The same reporting described smuggling of HBM into China via decoy server packages and said the price of a single HBM3E unit on the grey market had risen to about 4,000 dollars. SK Hynix said it has not supplied Huawei since 2020, and both Korean firms said they comply with export rules. TNW noted it could not verify those claims independently.

The Ascend 960DT is expected in the first quarter of 2027, reportedly with 288 GB of HBM and 9.6 TB/s of bandwidth, aimed at Nvidia's B200.

## Customers feel the pinch

The shortage could affect Huawei's largest buyers. Wccftech reports that DeepSeek is targeting 160,000 Ascend accelerators for a gigawatt-scale computing facility, a plan that may not be feasible within 2027 alone if supply stays tight.

## Why it matters for your business

For companies building AI services on Chinese hardware, the report suggests that available capacity in 2027 may be lower, or slower, than announced. Buyers should check exactly which memory configuration they are getting, since an Ascend card with LPDDR5 will perform very differently from one with HBM3E. For the wider market, the episode shows that memory, more than processors, has become the limiting factor for AI hardware, and that pressure is also pushing up DRAM prices for everyone else.

Source: [Wccftech](https://wccftech.com/huawei-ascend-ai-accelerator-rollout-lpddr5-hbm2-supply-crunch/), [The Next Web](https://thenextweb.com/news/huawei-hbm-smuggling-samsung-sk-hynix-ascend-960dt)
