---
title: "Huawei patent shows a way toward 1.4nm-class chips with older lithography machines"
description: "The 2022 application describes sextuple patterning that could reach pitches of 14 to 18 nm. Whether it can work in mass production is an open question."
cover: "/images/library/lib-hw-cpu/cover.webp"
coverAlt: "Collection of historical processors"
coverCredit: "Photo: Martijn Boer / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Collection_of_historical_CPUs.jpg"
tags: [it-news, hardware, chips]
date: 2026-12-28 07:29
image: /articles/huawei-1-4nm-sasp-patent/share.jpg
---

A Huawei patent application from 2022 describes how very fine chip wiring could be made with older lithography machines. Wccftech wrote about document CN119301758A on December 27 and linked it to the company's plan to reach 1.4nm-class chip density by 2031. The method is called self-aligned sextuple patterning, or SASP.

This is a patent and not a product. Huawei has not announced that it uses the process, and Wccftech is sceptical about its chances in production.

## Why Huawei needs a detour

The most advanced chips in the world are made with EUV lithography, which draws very fine lines in fewer steps. Export restrictions keep these machines out of China. Manufacturers there use older DUV machines with an argon fluoride (ArF) laser instead.

These come in two versions. In immersion machines, a layer of water between the lens and the wafer sharpens the image. Dry machines work without it and are less precise. According to Wccftech, US export controls, including the new MATCH Act, now put access to immersion equipment at risk too. A process that needs mainly dry machines would therefore be a useful backup for Huawei.

## How sextuple patterning works

If a machine cannot draw lines close enough together, manufacturers split the job into several steps. They deposit thin layers on the sides of existing lines and use them as a template for new, denser lines. Because the new lines follow the old ones, the technique is called self-aligned.

The pitch is the distance between the same points of two neighbouring lines. Wccftech gives these limits:

- **Quadruple patterning (SAQP):** ends at a pitch of about 24 nm, which corresponds roughly to the 3nm class.
- **Sextuple patterning (SASP):** could reach 14 to 18 nm.

Huawei's method has two stages. In the first, triple patterning creates the even tracks, including the power and ground rails. Dry ArF machines are enough for that. In the second, double patterning creates the odd tracks, which sit at a different height from the even ones.

The lines then have to be cut in the right places. Cuts at a pitch of at least 90 nm need either one exposure on an immersion machine or two on a dry one.

## The catch is in the number of steps

One wiring layer, known as M1, would have a pitch of 45 nm. Citing an analysis by Frederick Chen, Wccftech says it needs double patterning with immersion or triple patterning with dry machines.

Each extra step costs time and money and can add defects. The steps also have to line up with an accuracy of a few nanometres. A method can work in a laboratory and still produce too few good chips to pay off. Wccftech sums up its position in one sentence: "we will believe it when we see it."

## What Huawei has said

The company presented its LogicFolding approach in May 2026 as a way to raise chip density without the newest equipment. The target is a density comparable to the 1.4nm class by 2031. Names such as 1.4nm are labels for a generation of technology and do not describe the size of any actual part of the chip.

The patent does not prove that SASP is part of that plan. The connection comes from Wccftech, not from the company.

## Why it matters for your business

Nothing changes for buyers of computers, phones or servers in the near future. The target date is five years away, and a patent application says nothing about yield or price.

For companies in the semiconductor supply chain, the case shows how export rules influence research. If access to immersion machines is limited, demand can move toward deposition, etching and measuring equipment, because multiple patterning uses more of these steps. Suppliers in those fields should follow which machines the new US rules will cover. We described the current state of the law in [our article on the chip export bill](/articles/trump-chip-bill-unsigned-taiwan/).

Sources: [Wccftech](https://wccftech.com/huawei-1-4nm-sasp-patent-dry-arf/), [Fortune](https://fortune.com/2026/05/25/huawei-touts-chip-breakthrough-to-shorten-gap-with-tsmc)
