---
title: "Counterfeit 4TB WD_BLACK SN850X passed a health check and failed a 400GB copy"
description: "A buyer paid about $221 for a used SSD on the Chinese marketplace Xianyu. The drive looked almost new in software, but its real capacity was lower."
cover: "/images/library/lib-hw-ssd-2/cover.webp"
coverAlt: "NVMe solid-state drive"
coverCredit: "Photo: Jacek Halicki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:2017_Dysk_SSD_Plextor_M8Pe(Y)_256GB.jpg"
tags: [it-news, hardware, storage]
date: 2026-12-26 07:00
image: /articles/fake-wd-black-sn850x-4tb/share.jpg
---

A buyer who paid 1,480 yuan, about $221, for a used 4TB WD_BLACK SN850X on the Chinese second-hand marketplace Xianyu received a counterfeit. Wccftech reported the case on December 24, based on a post on X by a user going by the name Clark Kent.

At first the drive looked like a bargain in excellent condition. CrystalDiskInfo, a popular tool for reading drive health data, showed only three hours of power-on time. Benchmarks with small files reached 7,000MB/s.

## A large copy exposed it

The trouble showed when the buyer copied a 400GB folder to the drive. About two minutes later it was back in its box, ready to be returned.

H2testw, a free program that fills a drive with data and reads it back, then confirmed that the reported capacity had been altered.

## Three signs of a fake

Wccftech lists three further checks from the case:

- **The maker's own software.** The SanDisk Dashboard did not recognize the firmware on the drive, so it could neither verify the SSD nor update it.
- **Speed over a long write.** After more than 150GB of continuous writing, the speed fell below 300MB/s. According to the article, a genuine 4TB SN850X stays well above 1,200MB/s even once its fast cache is full.
- **The circuit board.** The fake had chips on one side only, with empty solder pads. Wccftech says the genuine 4TB model carries memory chips on both sides, and only the 1TB and 2TB versions are single-sided.

The three hours of power-on time proved nothing. The article warns that software such as CrystalDiskInfo can easily be fooled.

## Why the price was tempting

Memory and storage have become expensive, and Wccftech links scams like this one to the current memory shortage. As a comparison, it notes that a genuine 4TB Samsung 990 PRO costs $799.99 on Amazon even after a $300 discount. An offer at little more than a quarter of that price should make any buyer careful.

The same buyer had an earlier bad experience with used hardware. A second-hand RTX 4090 bought for $2,000 passed the FurMark stress test, but another tool, memtest_vulkan, found errors in its video memory.

This is one buyer's report about one drive, so it says nothing about how common such fakes are.

## What it means for you

The danger of a drive with falsified capacity is that it seems to work until it is asked to hold more than it really can. Files copied after that point may be lost.

If you buy a used or unusually cheap SSD, test it before you trust it with anything:

- write to the full capacity with H2testw and let it read the data back, on an empty drive
- open the manufacturer's own tool and see if it recognizes the model and firmware
- compare the circuit board with photos of the genuine version in the same capacity
- do all this while you can still return the drive

Pay in a way that offers buyer protection, and keep the packaging and screenshots of the results until the return period ends.

Source: [Wccftech](https://wccftech.com/4tb-nvme-ssd-scams-counterfeit-wd-black-sn850x-221/)
