---
title: "Researchers spot a hidden complexity breakthrough in an OpenAI paper"
description: "An AI-written matrix multiplication paper contains what may be the first superlinear lower bound for Boolean circuits."
cover: "/images/library/lib-science-lab/cover.webp"
coverAlt: "Modern biochemistry laboratory"
coverCredit: "Photo: Masur / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Biochemistry_laboratory_MPI-CBG-panorama.JPG"
tags: [ai-news, science]
date: 2026-12-12 00:00
---

A mathematics paper written by one of OpenAI's AI models may contain a major result in computer science that OpenAI itself did not point out. Two researchers, Or Zamir of Tel Aviv University and Ryan Williams of MIT, found it while reading the paper, New Scientist reported on 4 December.

## The paper

Last week OpenAI posted a preprint titled "The matrix multiplication exponent is nine fourths". It was written by one of the company's unreleased models and claims to settle how fast matrices can be multiplied in theory, a central question in computer science. Parts of that claim were checked with the Lean proof assistant, a tool that verifies proofs by computer.

## The hidden result

On the way to its main claim, the proof uses a lemma about a problem called element distinctness: deciding whether every item in a list is different. The paper proves that Boolean circuits, a basic model of computation, need more than a linear number of gates to solve this problem. The bound grows like n multiplied by a power of log n.

That may sound small, but it is a big deal. Until now, every known lower bound of this type for problems like this was linear. Williams said the problem "was considered essentially a black hole for research since the early 70s". Zamir said the lemma would be the first superlinear Boolean circuit lower bound for a non-trivial problem.

## Not yet verified

The lemma was not highlighted in OpenAI's release, and it was not checked in Lean. Researchers have not yet worked out exactly how the model derived it, so the result needs careful review before it can be accepted. OpenAI did not respond to requests for comment.

Zamir was critical of how the paper was presented. He called it "poorly written, long and obfuscated" and said: "We don't know if anybody actually looked at it before release. It's bizarre." Of the model, he said: "it's not a scientist who cares about science, it's a robot answering well-posed questions."

## Why it matters

If the lemma holds, it would be a breakthrough in circuit complexity, a field that has made little progress for decades. It also raises a new kind of problem: AI systems can now produce long, dense proofs faster than humans can read them, and important results may be missed. The news came a day after OpenAI posted another claimed result, a disproof of the smooth 4D Poincaré conjecture.

Also reported by [AI Weekly](https://aiweekly.co/alerts/zamir-and-williams-find-openai-proof-hides-1970s-circuit-bound).

Source: [New Scientist](https://www.newscientist.com/article/2602472-openai-solved-a-huge-problem-in-computer-science-and-didnt-even-notice/), 4 December 2026
