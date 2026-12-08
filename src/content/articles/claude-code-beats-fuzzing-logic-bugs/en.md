---
title: "Anthropic: Claude Code beat fuzzing at finding logic bugs"
description: "Claude found 11 of 21 patched logic bugs without hints. Fuzzing found none."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Classic IBM Model M mechanical keyboard"
coverCredit: "Photo: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [ai-news, developer-tools]
date: 2026-12-18 04:00
---

Anthropic researchers tested four ways of using AI models to find logic bugs in software, and the simplest one worked best. Asking a Claude model to review code as an agent found far more bugs than combining it with fuzzing or symbolic execution, according to a study published on 2 December.

## The test

Logic bugs are errors where a program runs without crashing but gives the wrong result. Classic fuzzing, which throws random inputs at a program, is good at finding crashes but often misses these. The team built a benchmark of 21 real logic bugs, all since patched, from SQLite (9), zstd (3), brotli (1) and the Rust image-png library (8), disclosed between 2016 and 2026. The model saw only the unpatched code and had to produce an input that triggers each bug. Each method ran three times per bug.

Every method was tested in two settings. In the informed setting the model was told which rule the bug breaks. In the blind setting it got no hint.

## Results

With Claude Mythos 5, using the model as a judge of fuzzing output found 1 bug informed and none blind, even after 8 hours of fuzzing. Model-driven symbolic execution found 13 informed and none blind. Agentic code review found 20 informed and 11 blind. Asking the model to write informal correctness proofs found all 21 informed and 8 blind.

"Simpler techniques, such as using LLMs to perform agentic code reviews, achieved the best results," the authors write in their summary. Newer models did better. In the blind review test Sonnet 4.5 found 1 of the 21 bugs and Mythos 5.2 found 15. Because older bugs may appear in training data, the team checked memorisation separately. On 9 bugs no model remembered, Mythos 5.2 still found 5.

## New bugs

The runs also turned up 316 other bugs. Of these 189 were already fixed or known and 127 were being reported. The team describes new vulnerabilities in the Caliptra root-of-trust firmware (CVE-2026-11835), in a macOS helper that let any local user get a root shell (CVE-2026-43783), and more than 100 soundness bugs in the Linux eBPF verifier, plus several dozen type-safety issues in the Rust compiler.

## Limits

The authors say blind results are much weaker than informed ones, so finding the right rule to check is still the hard part. The study gives no figures on cost or compute time.

Source: [Anthropic](https://www.anthropic.com/research/finding-logic-bugs), 2 December 2026
