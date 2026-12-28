---
title: "SHA-512 collision record rises to 38 of 80 steps, the full hash function stays unbroken"
description: "Two Tsinghua University researchers produced real collisions for shortened versions of SHA-512. The version used in practice is not affected."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Set of rake lock picks"
coverCredit: "Photo: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-news, security, cryptography]
date: 2026-12-28 07:33
image: /articles/sha-512-collision-attacks/share.jpg
---

Researchers Sitong Yuan and Hongbo Yu of Tsinghua University have found practical collisions for versions of SHA-512 shortened to 37 and 38 steps. The full function has 80 steps and has not been broken. Their paper, New Collision Attacks on SHA-512, was posted this month on the IACR ePrint server as number 2026/3595.

The previous practical record was 36 steps. For the two new results, the authors showed actual pairs of messages that lead to the same hash value.

## What a collision is

A hash function turns any file or message into a short fingerprint. SHA-512 produces one that is 512 bits long. It is used to check downloads, to sign documents and certificates, and in many security protocols.

A collision means that two different inputs have the same fingerprint. If someone could create such pairs for the full function, they could get one document signed and then swap it for another.

Cryptographers test hash functions by attacking versions with fewer steps. The gap between the longest version that can be attacked and the full one shows how much safety margin is left.

## The results in numbers

- 37 steps: about 2^52.39 computations and 99.29 MiB of memory. The earlier attack existed only on paper and needed 2^75.2.
- 38 steps: about 2^53.58 computations and 7.06 GiB of memory. The earlier theoretical figure was 2^99.
- 39 steps: about 2^93.01 computations, down from about 2^101. This one remains theoretical, because nobody can carry out that much work.

One computation here means one run of the function's core. The figure for 38 steps is roughly 13 million billion runs, which is a large job but possible with enough hardware. The figure for 39 steps is about 700 billion times higher.

For 39 steps, the authors tested their method with an easier variant called a semi-free-start collision. There the attacker may choose the starting values, which real use does not allow.

## Is SHA-512 still safe

Yes, based on what is known. The new attack reaches 38 of 80 steps, so more than half of the function is still untouched. The jump in difficulty between 38 and 39 steps also shows that every further step can be very expensive.

Results for shortened versions cannot simply be extended to the full one. They are useful as an early warning, because they show which direction the research is taking and how fast it moves.

The situation is different for older functions. Real collisions exist for the complete MD5 and SHA-1, and neither should be used for signatures.

## How firm the information is

The paper is a preprint, which means that it was published before formal peer review. We could not open the paper itself while writing this article. The figures come from two published summaries that agree with each other. Published message pairs are easy to check, so mistakes in the practical results would be found quickly.

## Why it matters for your business

You do not need to replace SHA-512 or SHA-256 in your systems because of this paper. Certificates, signed updates and file checks that use them remain valid.

It is a good reason to look for older functions, though. Search your code, backup scripts and partner connections for MD5 and SHA-1, and replace them wherever they protect against deliberate changes.

Passwords are a separate topic. A plain SHA-512 hash is a poor way to store them because it is too fast to compute, which helps an attacker who guesses. Use a function designed for passwords, such as Argon2 or bcrypt.

Sources: [IACR ePrint 2026/3595](https://eprint.iacr.org/2026/3595), [MLQ.ai](https://mlq.ai/news/tsinghua-researchers-achieve-first-practical-37-and-38-step-collision-attacks-on-sha-512/), [Newzino](https://newzino.com/story/new-collision-attacks-on-sha-512-37-and-38-step-practical-collisions-2c0b33)
