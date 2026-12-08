---
title: "Buggy Vect ransomware destroys data it cannot decrypt"
description: "Researchers found a flaw that makes paying the ransom pointless."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Network cables plugged into a switch"
coverCredit: "Photo: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-news, security, ransomware]
date: 2026-04-29 16:15
---

The Vect ransomware has a coding error that destroys most large files instead of holding them for ransom, according to researchers at Check Point. Because of the bug, files larger than 128 KB cannot be decrypted, even by the attackers. Help Net Security reported the findings on 29 April 2026.

## How the researchers got in

Vect is a ransomware-as-a-service (RaaS) operation, in which the developers rent the malware to affiliates who carry out attacks. Vect announced a partnership with the BreachForums cybercrime forum and offered an "affiliate key" to every registered user. Check Point opened a BreachForums account, which gave it access to Vect's panel and its ransomware builder.

With the builder, the researchers created and analyzed Windows, Linux and VMware ESXi variants of Vect 2.0. All three are statically compiled C++ programs that embed the libsodium cryptography library, support lateral movement inside a network and write the same encrypted file format.

## The bug

Vect splits files larger than 128 KB into four chunks and encrypts each one in turn, each with its own random nonce, a one-time value needed for decryption. A coding error makes every pass of the loop overwrite the same memory buffer with the new nonce. Only the nonce of the last chunk is saved in the file. The first three are never stored anywhere, so the data they protect is lost.

"Full recovery is impossible for anyone, including the attacker," the researchers wrote. Paying the ransom therefore does not bring back large files. The bug is present in all platform variants of Vect 2.0 and also in an earlier version seen in real attacks.

## More sloppy code

Check Point listed further flaws. The ransomware uses raw ChaCha20-IETF encryption with no authentication layer. Its fast, medium and secure speed modes are parsed but silently ignored. Obfuscation routines cancel themselves out, anti-analysis code is unreachable, and a thread scheduler slows down the encryption it was meant to speed up.

The researchers concluded that the operation shows "cryptographic and software engineering maturity that does not match the scale of the operation."

## What victims should know

Vect advertises double extortion, which means stealing data and threatening to publish it on a leak site. Its builder, however, cannot produce a data theft tool, so affiliates would need a separate one. Some affiliates may deploy only the encryptor, which gives victims even less reason to pay. Help Net Security also linked Vect to the TeamPCP supply chain campaign. For defenders, the case shows again that offline backups matter more than any promise from attackers.

Also reported by: [The Register](https://www.theregister.com/2026/04/28/dont_pay_vect_a_ransom/)

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/04/29/vect-ransomware-bug/), 29 April 2026
