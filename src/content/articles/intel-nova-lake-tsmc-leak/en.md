---
title: "Leak: most of Intel's Nova Lake compute tiles are made by TSMC"
description: "Leaker Jaykihn says only the smallest Nova Lake compute tile uses Intel's 18A-P process. Intel publicly names 18A-P and has not confirmed the leaked list."
cover: "/images/library/lib-hw-cpu/cover.webp"
coverAlt: "Collection of historical processors"
coverCredit: "Photo: Martijn Boer / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Collection_of_historical_CPUs.jpg"
tags: [it-news, hardware, chips]
date: 2026-12-24 07:31
image: /articles/intel-nova-lake-tsmc-leak/share.jpg
---

Most versions of Intel's upcoming Nova Lake processors will have their main computing part made by TSMC in Taiwan, according to a leak. The claim comes from the hardware leaker Jaykihn on X and was published by TechPowerUp in mid-December. TrendForce analyzed it on December 16.

Intel has not confirmed the list. Everything about the split between factories below is unverified.

## What the leak says

Modern Intel processors are assembled from several small chips, called tiles. The compute tile holds the main cores, so it matters most for speed. Jaykihn lists four versions of it, where P stands for performance cores and E for efficiency cores:

- 4P+0E: Intel 18A-P
- 4P+8E: TSMC N2P
- 8P+16E: TSMC N2P
- 8P+16E with extra cache (bLLC): TSMC N2P

If this is correct, only the smallest design would come from Intel's own 18A-P process. N2P belongs to TSMC's 2-nanometer family.

Intel would still make several other parts. The hub tile with four low-power cores and the smaller graphics tiles are said to use 18A-P, while the input and output tile stays on the older Intel 3 process. The large graphics tile with 12 Xe cores would go to TSMC.

## Early samples were different

In October, Wccftech reported other posts by the same leaker. According to these, the first engineering samples of the 8P+16E tile were made on 18A-P in April and May. Samples on TSMC's N2P followed in July and August.

The leaker claims that the 18A-P version was made only so that partners could receive samples on time, and that it was never meant for sale. The reports name performance and transistor density as the likely reasons for the change.

## Intel's public line

Intel's own statements sound different. At a Wells Fargo conference on December 8, John Pitzer, head of investor relations, said that Nova Lake's CPU tile uses 18A-P and the I/O tile Intel 3. CEO Lip-Bu Tan has called Nova Lake the company's first client product on 18A-P.

The two versions do not completely exclude each other, because one compute tile is made on 18A-P in the leak as well. Earlier reports, however, had said that Intel would make 80 to 90 percent of the compute tiles itself. TrendForce writes that the leak appears to differ from Intel's public statements.

## Why the factory matters

Intel wants to make chips for other companies too, and its own products are the best advertisement for that. Tan said in November that the 18A family had won its first outside customer, which has not been named. If Intel chose TSMC for its most important desktop parts, it would raise questions about how ready 18A-P is.

TrendForce expects that news at the CES trade show and updates on production yields could make the picture clearer. Wccftech lists the desktop version for 2027, with up to 52 cores and the new LGA 1954 socket.

## What it means for you

The name of the factory should not decide your purchase. Speed, power use, heat and price will matter, and none of these can be judged from this leak.

- If you need a computer now, there is no reason to wait because of this news.
- If you plan to upgrade to Nova Lake, count on a new motherboard, since the socket changes.
- Wait for independent tests of the finished processors, and compare the exact model you want to buy. Different models may contain tiles from different factories.

Sources: [TrendForce](https://www.trendforce.com/news/2026/12/16/news-intels-nova-lake-reportedly-relies-more-on-tsmcs-n2p-than-expected-raising-questions-over-18a-p/), [Wccftech](https://wccftech.com/intel-built-first-nova-lake-samples-on-18a-p-then-handed-compute-tiles-to-tsmc-n2p/)
