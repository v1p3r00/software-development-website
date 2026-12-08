---
title: "Tencent says its open Hy4 model solved a decades-old geometry problem"
description: "Hy4 reportedly proved the last open case of a 1961 question from X-ray research."
cover: "/images/library/lib-science-lab-2/cover.webp"
coverAlt: "Historic photo of a laboratory from the Fortepan archive"
coverCredit: "Photo: FOTO:Fortepan — ID 870: Adományozó/Donor: UVATERV. / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Laboratory_Fortepan_870.jpg"
tags: [ai-news, science]
date: 2026-12-15 20:00
---

Tencent's Hunyuan team says its open-weight model Hy4 has produced a complete proof for the last open case of a geometry question first asked in 1961. The company also open-sourced HyProver, a team of AI agents for mathematical proofs, and published the raw reasoning traces behind its results. The claims have not yet been independently verified.

## The problem

The question comes from geometric tomography, the study of how much of a shape can be recovered from its projections, called X-rays. In 1961 the mathematician Preston Hammer asked how many X-rays are needed to uniquely determine a convex body. An X-ray here records how much of the body lies along each line through it.

In 1983 Kenneth Falconer and Richard Gardner proved that two point X-rays are enough for a flat convex shape when the line joining the two sources passes through the shape. The case where that line misses the shape stayed open. According to Tencent, Hy4 produced a complete proof of it, and with HyProver the result was extended to every dimension.

## How it was done

Hy4 attempted the problem eight times. It reported failure in seven runs and produced the full proof on the eighth. Tencent presents the honest failures as a feature, since a model that admits it cannot solve something is easier to trust.

The Hammer case is part of a larger study. Tencent tested seven frontier models on 140 open problems from the research literature. Hy4 alone solved 52, and HyProver added 13 more, for 65 in total. Tencent released all 416 reasoning traces for the 52 problems, including failed runs.

## Caveats

The proofs were graded by OpenAI's GPT-6 Astra and checked by human experts whom Tencent has not named. They were not formally verified in a proof assistant such as Lean. Hy4 is also not the strongest model in the study. Its first-attempt success rate was 26.4 percent, behind GPT-6.1 Sol at 59.3 percent, and its rate of wrong proofs was 9.5 percent, against 1.2 percent for GPT-6.1 Sol. Each run cost about 4.81 dollars on average.

## Why it matters

AI systems have started to contribute to open research problems in mathematics, but most such results so far came from closed models. An open-weight model with published traces lets outside mathematicians check both the proofs and how the model reached them.

Also reported by [OfficeChai](https://officechai.com/ai/chinas-tencent-says-its-open-hy4-model-has-solved-a-65-year-old-geometry-problem/).

Source: [Tencent](https://hy.tencent.ai/research/hymath?langVersion=en), 2 December 2026
