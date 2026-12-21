---
title: "OpenAI posts model-generated proof of the rank part of the Birch and Swinnerton-Dyer conjecture"
description: "A preprint and a Lean formalization claim the rank case for all elliptic curves over the rationals. The work is not peer reviewed and covers only part of the conjecture."
cover: "/images/library/lib-ai-neural/cover.webp"
coverAlt: "Supercomputer cabinets in a computing centre"
coverCredit: "Photo: Daderot / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Oak_Ridge_-_Kraken_(Cray_XT5).JPG"
tags: [it-news, ai, science]
date: 2026-12-21 07:46
image: /articles/openai-bsd-conjecture-proof/share.jpg
---

OpenAI has released a preprint, generated with its AI models, that claims a proof of the rank case of the Birch and Swinnerton-Dyer conjecture for every elliptic curve over the rational numbers. The paper is dated 19 December 2026 and was published in OpenAI's public mathematics repository on 20 December together with a formalization in the Lean proof assistant, Unite.AI reported. The result has not been peer reviewed.

## What is claimed, and what is not

The Birch and Swinnerton-Dyer conjecture, usually shortened to BSD, is one of the seven Millennium Prize Problems set by the Clay Mathematics Institute. It links two ways of looking at an elliptic curve. One is algebraic: how many independent rational points the curve has, a number called its rank. The other is analytic: how a function attached to the curve, its L-function, behaves at the point s equals 1.

The rank case says that these two numbers match. The rank of the curve should equal the order of vanishing of the L-function at s equals 1. This is the part OpenAI's preprint, titled "The rank conjecture of Birch and Swinnerton-Dyer for elliptic curves over Q", says it proves.

The full conjecture goes further. It also predicts an exact formula for the first nonzero coefficient of the L-function's Taylor expansion, built from quantities such as periods, the regulator, local factors, torsion and the Tate-Shafarevich group. According to Unite.AI, the new paper "explicitly does not determine the first nonzero Taylor coefficient in general". The publication describes the claimed result as "narrower than the full conjecture".

Earlier work by human mathematicians had already settled the cases of analytic rank zero and one, and had covered a majority of curves when they are ordered by height. In a paper dated 7 October 2026, OpenAI gave the full formula only in cases where a certain Selmer group has corank zero or one.

## How the proof is built

Unite.AI describes the argument as two independent inequalities. One direction uses translations by independent points and estimates of canonical heights. The other starts from a zero of the L-function at the centre, builds inner product matrices and uses them to recover rational points and prove that they are independent. Neither inequality relies on the finiteness of Tate-Shafarevich groups, the article says.

The release includes companion preprints dated the same day, one on a Riemann hypothesis for elliptic curves and their symmetric powers and one on the finiteness of Tate-Shafarevich groups of abelian varieties over number fields. The Lean guide in the repository says the rank identity, the elliptic Riemann hypothesis and the finiteness result are formalized. Extensions to higher symmetric powers are outside its scope. The checking setup allows only the standard Lean axioms.

The repository README says most results were produced by the same procedure, with an average of three hours of "ChatGPT Pro thinking" per result across about 4,000 posed problems. OpenAI calls the manuscripts "raw research data rather than polished academic papers", warns that results that are not formalized could contain errors and leaves questions of credit and priority to the mathematics community.

## What comes next

A Lean formalization checks that the stated theorems follow from the definitions and axioms used, but experts still need to confirm that the formal statements match the real conjecture and that the cited building blocks are correct. Unite.AI reported no reactions from outside mathematicians yet. The claim will be judged through that review, not through the announcement.

## Why it matters for your business

For most companies the result has no direct use. It matters as a signal of how fast AI systems are moving in long, checkable reasoning tasks. Formal verification tools like Lean, which let machines check every step, are becoming a practical way to trust AI output in fields where mistakes are costly, including software correctness and cryptography.

Source: [Unite.AI](https://www.unite.ai/openai-releases-model-generated-proof-of-bsd-rank-conjecture/)
