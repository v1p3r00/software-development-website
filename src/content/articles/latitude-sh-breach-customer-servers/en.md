---
title: "Latitude.sh breach disrupted the bare metal host and led to five customer servers being compromised"
description: "Megaport's Latitude.sh says 20 customer servers were accessed and five compromised. Customers reported drained crypto wallets, which the company has not confirmed."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Network switches with patch cables"
coverCredit: "Photo: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-news, security]
date: 2026-12-11 07:16
image: /articles/latitude-sh-breach-customer-servers/share.jpg
---

Latitude.sh, a bare metal server host owned by the Australian network company Megaport, has confirmed a security breach that disrupted its platform and led to attackers compromising customer servers. In a filing with the Australian Securities Exchange (ASX), Megaport said that after reviewing logs from about 13,000 of its more than 16,000 customer servers, it had found 20 physical machines that had been accessed, five of which were compromised. Limited customer information in a back-office database "appears to have been accessed," the company said.

The disruption began on Monday, 7 December, at 15:16 UTC, according to the timeline on Latitude.sh's status page as summarised by Cloud News. The API and customer portal came back with limited functionality early on 9 December, and restoration work was still continuing later that day. Latitude.sh has not said how the attacker got in, and no group has claimed the intrusion.

## Crypto users raised the alarm first

Latitude.sh markets its servers to Solana validators and other crypto infrastructure operators, and the first public warnings came from that community. On Monday afternoon US Eastern time, the X user Shardo warned of a possible major security incident and advised: "if you have any private keys on their server get them off right away." Minutes later, Shardo reported that wallets had been drained, adding that only wallets whose keys were stored on the server were affected.

Researcher Chaofan Shou posted that "Latitude is very likely hacked yesterday" and said bare metal machines belonging to Shou and friends had been compromised. Cointelegraph reported an estimate from Shou of losses near 1 million dollars. Unchained, which reported the timeline, said it could not independently verify the losses, and neither Latitude.sh nor Megaport has confirmed any theft. Megaport's filing does not mention crypto losses.

Megaport requested a trading halt, and lodged its disclosure with the ASX on Tuesday, 8 December, US time, about 27 hours after the first warning on X. Its shares had fallen about 13.7% by the time of the halt, from 14.08 to 12.15 Australian dollars, and rose about 12.7% to 13.63 Australian dollars when trading resumed on Wednesday.

## What the company did

Megaport said it reset authentication keys and credentials, brought in outside cybersecurity specialists and notified the Australian Cyber Security Centre. It temporarily restricted customer access to the Latitude.sh API and control plane, the dashboard and tools customers use to manage their servers, and suspended access to virtual machines, which it said made up about 0.3% of its November compute revenue. Bare metal servers stayed online, and the separate Megaport network was not affected.

The company said it does not "anticipate a material impact on its operations or financial performance," but cautioned that forensic work "will take time." In its reply to an ASX price query, Megaport linked the share drop to the incident, "given the current higher incidence of cyber incidents affecting businesses around the world."

Checks on the remaining roughly 3,000 servers are still running, so the number of affected machines may change.

## What customers are told to do

Latitude.sh is advising all customers, not only those it has contacted, to change root passwords, review authorised SSH keys and remove any they do not recognise, rotate secrets stored on their servers and monitor for suspicious activity. Cloud News adds that any key that sat on an affected machine, including API, database and backup credentials, should be treated as exposed, and that a server whose integrity is in doubt should be reinstalled from scratch.

## Why it matters for your business

A breach at a hosting provider can reach your servers even if your own security is sound, because the provider's control plane has privileged access to the machines. If you rent bare metal or cloud servers, keep secrets such as private keys and API tokens out of plain files on the server where possible, use hardware or managed key storage, rotate credentials after any provider incident and keep a tested plan for rebuilding servers from clean images.

Source: [Unchained](https://unchainedcrypto.com/megaport-discloses-latitude-sh-breach-a-day-after-a-user-said-wallets-were-drained/), [Cloud News](https://cloudnews.tech/latitude-sh-breach-customer-servers-compromised/)
