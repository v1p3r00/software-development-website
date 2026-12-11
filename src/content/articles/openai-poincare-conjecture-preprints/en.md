---
title: "OpenAI preprints claim to disprove the smooth 4D Poincaré conjecture"
description: "Six unreviewed manuscripts claim exotic four-spheres exist and come with a Lean proof."
cover: "/images/library/lib-science-lab-2/cover.webp"
coverAlt: "Historic photo of a laboratory from the Fortepan archive"
coverCredit: "Photo: FOTO:Fortepan — ID 870: Adományozó/Donor: UVATERV. / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Laboratory_Fortepan_870.jpg"
tags: [ai-news, science]
date: 2026-12-11 00:00
image: /articles/openai-poincare-conjecture-preprints/share.jpg
---

OpenAI has published six manuscripts that claim to disprove the smooth four-dimensional Poincaré conjecture, one of the best-known open problems in mathematics. The papers were produced by an unnamed internal AI model and posted on 4 December in OpenAI's public mathematics repository on GitHub, together with a formal proof in the Lean proof assistant.

## The problem

In 1904, Henri Poincaré asked whether every three-dimensional space with the basic properties of a sphere is in fact a sphere. Grigori Perelman proved this in the early 2000s. In four dimensions, Michael Freedman settled the topological version in 1982. The smooth version remained open: is every smooth four-dimensional space that looks like a sphere, in the sense of homotopy, actually a standard smooth sphere?

The new papers say no. They claim to construct "exotic" four-spheres, spaces with the shape of a sphere that cannot be smoothly turned into the standard one.

## Two approaches

The manuscripts take two independent routes. The main paper, "Exotic four-spheres detected by Khovanov homology", uses tools from knot theory. Three other papers use a technique based on so-called nonabelian monopoles and claim that there are infinitely many exotic four-spheres. One of them calculates an exact value of a geometric quantity called the Yamabe invariant for one such sphere.

## What has been checked

The Lean formalisation checks only the central claim, that at least one exotic four-sphere exists. The claims about infinitely many examples and the Yamabe invariant are outside it. Google DeepMind's Formal Conjectures benchmark marked the problem as solved on 7 December, and an independent tracker built the proof from source without finding unfinished steps. No human mathematician has yet checked all six manuscripts.

OpenAI itself is careful: "These manuscripts are best understood as a form of raw research data, rather than polished academic papers," it wrote, and some unformalised results could contain errors.

## Reactions

Mathematicians quoted by Nature are cautiously interested. "We've just started to look at the details," said Paul Wedrich of the University of Hamburg. Ciprian Manolescu of Stanford said he was excited, noting that the proof brings new ideas and partly builds on his own work.

## Why it matters

If the result holds, it would settle a question that has been open for decades and show that AI can produce new mathematics at the research frontier. It also highlights a new challenge: AI systems now publish long, dense proofs faster than experts can review them, making formal verification tools like Lean increasingly important.

Also reported by [The Next Web](https://thenextweb.com/news/openai-smooth-4d-poincare-conjecture-disproof) and [Unite.AI](https://www.unite.ai/openai-reports-six-manuscripts-disprove-4d-smooth-poincare-conjecture/).

Source: [GitHub (OpenAI)](https://github.com/openai/math/blob/main/history.md), 4 December 2026
