---
title: "OpenAI restricts access to its AI cryptography research"
description: "Research chief Mark Chen told staff to stop using models on encryption-breaking maths problems."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [ai-news, encryption]
date: 2026-12-16 20:00
---

OpenAI has put its research on AI and cryptography on a need-to-know basis, after its research chief warned staff that an AI-driven breakthrough against encryption could "melt the internet." The news, first reported by The Information, came as Anthropic disclosed that its own unreleased models had found a new, theoretical attack on a type of maths used in post-quantum encryption.

## What OpenAI did

According to The Information, OpenAI research chief Mark Chen told staff on 12 November to stop using AI models on maths problems that could break encryption, naming lattice problems in particular. In an internal message he said the company needed to "tread carefully" and wrote that a breakthrough could "melt the internet," calling it more serious than recent software flaws in web technologies such as PHP. The research now runs on a need-to-know basis so that defenders can find weaknesses before attackers do. OpenAI declined to comment.

## What Anthropic found

Anthropic said on X that unreleased internal Claude models had found a new attack on structured lattice cryptography. That kind of maths underpins ML-KEM and ML-DSA, the new encryption and signature standards from the US standards body NIST, which are meant to resist future quantum computers. Anthropic published four papers on GitHub. Three concern unstructured lattices and, according to The Decoder, strengthen confidence in them. One concerns structured lattices.

The attack targets a 14-year-old maths problem and, in theory, solves it faster than was thought possible. In practice it does not threaten anyone today. It needs a large quantum computer, which does not exist yet, and it is only faster at enormous key sizes. At real key sizes it is much slower than known methods, even slower than guessing. Anthropic says it tried to turn it into a practical attack and failed. It shared drafts with the US government and with the Cryptography Incident Review Group (CIRG), a group of 21 independent researchers, in mid-November.

## What experts advise

CIRG and Anthropic say there is no immediate impact on current systems. CIRG advises organisations to keep moving to post-quantum standards, because waiting means staying on older methods that are easier to attack. Both recommend hybrid designs that combine several mathematical approaches, and systems that can switch methods quickly in an emergency.

It is not the first such result. In July a Claude Mythos preview helped find a flaw in the HAWK signature scheme, which its developers then withdrew from NIST's review.

Also reported by [The Decoder](https://the-decoder.com/openai-warns-an-ai-encryption-breakthrough-could-melt-the-internet-as-anthropics-models-find-a-theoretical-weakness/). Statements: [Anthropic on X](https://x.com/AnthropicAI/status/2127538548119339339), [CIRG](https://cirg.org/statements/1/).

Source: [The Decoder](https://the-decoder.com/openai-warns-an-ai-encryption-breakthrough-could-melt-the-internet-as-anthropics-models-find-a-theoretical-weakness/), 1 December 2026
