---
title: "WhatsApp starts rolling out post-quantum encryption, beginning with one-to-one chats"
description: "Meta is adding quantum-resistant protection to existing end-to-end encryption on mobile and web. More platforms should follow in the first half of 2027."
cover: "/images/library/lib-mobile-smartphones/cover.webp"
coverAlt: "Five smartphones side by side"
coverCredit: "Photo: Kskhh / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:5_different_Smartphones.jpg"
tags: [it-news, security, messaging]
date: 2026-12-24 07:48
image: /articles/whatsapp-post-quantum-encryption/share.jpg
---

WhatsApp has begun adding post-quantum protection to its end-to-end encryption, starting with one-to-one messages on mobile and web. Parent company Meta announced the rollout on December 21. More parts of the app and more platforms should follow in the first half of 2027. Users do not have to do anything.

## What changes in the app

The new protection is hybrid. It adds a quantum-resistant method on top of the encryption WhatsApp already uses, so a weakness in one of the two does not expose the message on its own. The connection between the app and WhatsApp's servers already had hybrid protection. The new step brings it into the end-to-end encryption between the people in a chat.

The goal is to stop an attack known as "store now, decrypt later." An attacker records encrypted traffic today and waits for a computer powerful enough to open it.

Some practical details are missing. The Hacker News points out that Meta did not say how many chats already have the upgrade, which app version is needed, or how users can check a particular chat. WABetaInfo reported on December 9 that it had found a post-quantum icon in an Android beta, but the feature was not available to testers at that point.

Meta's post does not specify which algorithms the WhatsApp rollout uses. Across the company, Meta has chosen ML-KEM for agreeing on keys and ML-DSA for digital signatures. Both are standardized by the US institute NIST.

## Why Meta is in a hurry

Meta plans to complete its planned post-quantum measures across the company by the end of 2027, starting with critical systems. It says recent code-breaking research assisted by AI has reduced the estimated safety margin of the encryption standards in use. Meta stresses that this does not mean today's encryption can be broken.

US authorities take a similar line. The White House cyber director's office, the NSA and CISA said on December 2 that the recent advances "do not present an immediate and widespread threat," but urged a quick upgrade. OpenAI and Anthropic said on December 6 that their researchers had found the weaknesses behind the warning, and that the new quantum-resistant standards are not affected.

Microsoft also moved its deadline from 2029 to the end of 2027 last week, The Hacker News reports.

## Signatures and certificates come next

Meta dealt with encryption first because recorded messages can be attacked later. It now wants to speed up the replacement of signatures and certificates too. A connection can have post-quantum encryption and still rely on an older type of certificate to prove who is on the other side.

Inside the company, a tool scans the code every day for new uses of older cryptography and creates tasks for the teams responsible. Systems that cannot switch yet are moving to a stronger classical key, which Meta describes as a temporary measure.

## WhatsApp is not the first

Signal introduced similar protection in September 2023, and Apple brought it to iMessage in February 2024. The difference is scale. WhatsApp has more than 3 billion monthly users and has encrypted chats end to end by default since April 2016.

## What it means for you

Keep WhatsApp updated on your phone and use the current web version. There is no switch to turn on, and you should be suspicious of any message that asks you to "activate" quantum protection through a link.

The announcement covers one-to-one messages first, so do not assume that group chats already have the same protection. It also does not help if someone gets hold of your unlocked phone. A screen lock, two-step verification and a regular look at your linked devices remain the most useful steps.

Sources: [Meta Engineering](https://engineering.fb.com/2026/12/21/security/accelerating-metas-migration-to-post-quantum-cryptography/), [The Hacker News](https://thehackernews.com/2026/12/whatsapp-begins-rolling-out-hybrid-post.html)
