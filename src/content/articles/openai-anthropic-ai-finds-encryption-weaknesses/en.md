---
title: "OpenAI and Anthropic models found weaknesses in internet encryption"
description: "Researchers at both companies found weak points in some of the maths behind encryption while testing unreleased models."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [ai-news, encryption]
date: 2026-12-10 08:00
---

Anthropic and OpenAI have confirmed that researchers at both companies, while testing unreleased AI models, separately found weaknesses in some of the cryptography that protects the internet. The two companies explained the findings in a joint statement published on 5 December, three days after US government agencies urged a rapid move to post-quantum encryption.

## What was found

According to the statement, "The weaknesses are in the underlying mathematics and have always existed." The companies have not said which encryption schemes are affected or which models found the problems. They say the findings are unrelated to Anthropic's recent research papers on lattice cryptography.

The companies stress that the risk is limited: "These findings do not affect NIST's post-quantum standards and they aren't an immediate threat to the public." The new post-quantum standards from the US National Institute of Standards and Technology "rely on different math principles that do not share the same weaknesses".

## How it was handled

Both companies reported the weaknesses promptly to the US government and consulted it on what to disclose and when. The government referred to the discoveries in its announcement on 2 December, when the NSA and other agencies advised organisations to switch to post-quantum cryptography.

## What the companies are doing

The statement lists several steps:

- supporting a faster migration to post-quantum cryptography, as the government has asked
- moving their own systems to post-quantum cryptography, with the first half of 2027 as the target and critical systems finishing earlier
- restricting access to the findings, tightening security around their most capable models and not publishing the methods or exact timelines of the discoveries
- adding safeguards to commercial and internal models so they cannot help develop new attacks on widely used cryptography

The companies argue that testing a model's cryptographic abilities before release is good practice, because "systems earn trust by surviving repeated attempts to break them."

## Why it matters

It is unusual for two rival AI labs to publish a joint statement, and it shows how seriously they take the issue. The episode marks a new stage: AI models are now strong enough to find flaws in the mathematics that secures banking, messaging and the web. The advice for organisations is the same as before, only more urgent: switch to post-quantum encryption.

The [NSA announcement](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) is available online.

Source: [Anthropic](https://www.anthropic.com/news/joint-statement-cryptography), 5 December 2026
