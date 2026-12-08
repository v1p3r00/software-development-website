---
title: "Canonical plans more AI in Ubuntu this year"
description: "Jon Seager says it will favour local inference and open-weight models."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, distros, ai]
date: 2026-04-27 17:15
---

Canonical will add AI features to Ubuntu during 2026, but says the distribution is not turning into an AI product. Jon Seager, Canonical's VP of engineering, set out the plans in a post titled "The Future of AI in Ubuntu" on the Ubuntu Discourse forum. OMG! Ubuntu reported on the post on 27 April 2026.

## A cautious approach

According to Seager, Canonical is "ramping up its use of AI tools in a focused and principled manner." The company prefers local inference, meaning models that run on the user's own machine, and open-weight models whose licence terms fit Canonical's values. Licences will matter more than the model weights alone when deciding what ships.

Canonical splits the plans into two kinds of features. Implicit features use on-device AI to improve what already exists, for example text-to-speech and speech-to-text for accessibility. Explicit features are new AI tools, such as text generation for writing documents and agents that manage files automatically.

## Delivered as snaps

The features will run on local models packaged as snaps. Canonical has already laid the groundwork with its inference snaps, which include optimised and quantised versions of Qwen and DeepSeek models. Local inference needs fairly capable hardware, and Seager expects smaller models to close the gap with larger ones over time.

There will be no global switch to turn all AI off. Seager called such a switch complex to build. Because the features come as separate snaps, users can remove them.

Canonical also wants Ubuntu to work well with AI agents. Snap confinement is meant to act as a guardrail, and the stated goal is for Ubuntu to offer basic building blocks for agents: read-only analysis, tightly scoped permissions and full auditability.

## Inside Canonical

Engineers at Canonical will be assessed on whether they "understand where AI tools add value," not on how much they use them. Seager wrote that using AI for its own sake rarely leads to good production code, and that AI will not replace Canonical staff.

## When to expect it

More details will follow in the coming months. A first preview is planned for Ubuntu 26.10, codenamed Stonking Stingray, due in October 2026.

OMG! Ubuntu called the stance measured but light on specifics. Many Linux users are wary of AI features after Microsoft pushed them into Windows 11, and open source projects have reported floods of AI-generated pull requests. Canonical's promise of local models and removable snaps is aimed at those concerns.

Also reported by: [Ubuntu Discourse](https://discourse.ubuntu.com/t/the-future-of-ai-in-ubuntu/81130)

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/04/ubuntu-ai-features), 27 April 2026
