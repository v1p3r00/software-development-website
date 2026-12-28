---
title: "Google blocks Gemini from helping to break widely used encryption"
description: "Google is changing its Gemini usage rules and adding dedicated filters to the Carbon and Neon models. Security reviews and post-quantum migration stay allowed."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Split ergonomic keyboard used for programming"
coverCredit: "Photo: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-news, ai, cryptography]
date: 2026-12-28 07:42
image: /articles/gemini-cryptography-safeguards/share.jpg
---

Google is adding dedicated safeguards to its newest Gemini models so that they cannot be used to break widely used encryption. Google DeepMind announced the step on December 27. The company is also changing its Generative AI Prohibited Use Policy, which will now state that using its models to reduce the security of widely used cryptography is forbidden.

The filters are being rolled out on the latest models, Carbon and Neon.

## What will be refused

According to the announcement, the safeguards target three kinds of requests:

- Breaking cryptographic schemes that are in wide use.
- Weakening the hardness assumptions behind them. These are the mathematical problems that nobody is supposed to be able to solve in a reasonable time.
- Work in complexity theory that would narrow the gap between classes of problems in a way that affects cryptography.

TechCrunch quotes Google as saying that only "a limited number of very specific requests" should be affected. The company admits that "unnecessary refusals" may happen and says it will keep adjusting the system to reduce false alarms.

## What stays allowed

Ordinary security work is still permitted. Google lists moving code to post-quantum algorithms, using cryptographic libraries to protect software, security reviews and defensive operations. Studying cryptography and known methods of analysis is fine as well, and so is generating or checking mathematical proofs. As an example it mentions the formal verification of the Signal protocol with its AlphaProof Code system.

## Second lab with such a rule in a month

Google is following Anthropic. On December 8 that company banned the use of Claude for developing new or better methods of breaking widely used cryptography, and added its own filters, as we reported at the time. The two rules are similar in purpose. Both allow normal development work, and both companies expect some legitimate requests to be blocked by mistake.

The background is the same too. On December 2 the US agencies NSA and CISA and the Office of the National Cyber Director called for a faster move to post-quantum encryption. A few days later OpenAI and Anthropic said that their researchers had found weaknesses in some of the cryptography that protects the internet, and added that these were not an immediate threat to the public. Google, Amazon, Apple, Cloudflare, Meta, Microsoft and others signed a joint pledge to speed up the transition. TechCrunch notes that the concerns also set off a large sell-off in bitcoin and other cryptocurrencies.

Google says its decision follows extensive discussions with defenders and contact with the US government.

## Open questions

The announcement gives no figures on how many conversations the filters will affect. The summaries we have seen also do not mention a way for university researchers to ask for an exception. Commenters on social media, quoted by TechCrunch, have compared the move with Anthropic's restrictions, which drew criticism from researchers.

A filter in Gemini or Claude also does not stop people who use openly downloadable models or conventional tools. It slows down one route.

## Why it matters for your business

If you use Gemini to write or review code, you should notice little. Setting up TLS, checking how an application stores passwords or replacing old algorithms remains permitted. If the model refuses such a task, describe the defensive purpose clearly and try again.

The more important message is about timing. The largest technology companies and the US government are pushing for post-quantum encryption at the same moment. A sensible first step is a list of where your company uses encryption: website, VPN, backups, payment connections and software from suppliers. Then ask each supplier when it plans to support post-quantum algorithms.

Sources: [Google DeepMind](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/), [TechCrunch](https://techcrunch.com/2026/12/27/google-says-its-adding-guardrails-to-prevent-gemini-from-weakening-cryptography/)
