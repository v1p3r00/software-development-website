---
title: "WireGuard v2 is in development to guard against AI cryptanalysis"
description: "Lead developer Jason Donenfeld confirmed the work, citing fears that AI could break current cryptography."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Volunteer repairing a computer at a Linux Day event"
coverCredit: "Photo: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-news, linux, security, open-source]
date: 2026-12-04 18:15
---

Jason A. Donenfeld, the creator of the WireGuard VPN protocol, has begun work on a second version of the protocol, citing recent advances in AI-assisted mathematics that could weaken today's cryptography. Donenfeld announced the work in a post to the WireGuard mailing list on 2 December 2026, and Phoronix reported on it on 4 December.

## Why now

The post, titled "Post Quantum WireGuard, WireGuard v2, ongoing AI discoveries, and so forth," responds to public discussion about AI tools producing new mathematical results that could affect cryptographic security. Donenfeld wrote that "the WireGuard Project is aware of this, and is actively charting a path forward." The post also links to an NSA press release on the move to post-quantum cryptography.

"I've already begun investigating updating the protocol for a WireGuard v2," Donenfeld wrote, while making clear that the mailing list is not the place to design it collectively.

## Built to change

WireGuard was designed with versioned cryptography. Instead of letting peers negotiate between many algorithms, a weakness that has caused problems in older protocols, each version of WireGuard uses one fixed set of primitives. When those primitives are broken, the version number goes up and new software ships. "When things are broken (well, hopefully before things are broken), we'll roll out new software," Donenfeld wrote.

The hard part is keeping WireGuard's strengths, its small code base, speed and simple configuration, while replacing the elliptic-curve cryptography it uses today. Post-quantum algorithms generally have much larger keys and messages. As Donenfeld put it: "ECC was really in an ergonomic sweet spot, which we'll have to move on from."

## Protection available today

Users who worry now do not have to wait. WireGuard already supports an optional 256-bit pre-shared key. If that key is exchanged over a secure offline channel, the tunnel's security rests on the symmetric ChaCha20 key rather than on elliptic curves, which are the part threatened by quantum computers. Where an offline exchange is not practical, users can run one or more post-quantum key exchanges inside an existing tunnel and feed the result into the pre-shared key slot. Donenfeld said some VPN providers already do this.

## No timeline yet

The post gives no release schedule, no chosen algorithms and no specification. WireGuard is built into the Linux kernel and used by many commercial VPN services, so any v2 will need careful rollout across operating systems and providers.

The full message is on the [WireGuard mailing list](https://lists.zx2c4.com/pipermail/wireguard/2026-December/009817.html).

Source: [Phoronix](https://www.phoronix.com/news/WireGuard-v2-Development), 4 December 2026
