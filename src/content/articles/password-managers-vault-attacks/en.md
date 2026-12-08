---
title: "Researchers find design flaws in major password managers"
description: "ETH Zurich says vaults can be exposed if servers are compromised."
cover: "/images/library/lib-security-cctv/cover.webp"
coverAlt: "Surveillance camera on a pole"
coverCredit: "Photo: Holzklöppel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Surveillance_camera_in_K%C3%B6nigsdorf.jpg"
tags: [it-news, security, passwords]
date: 2026-02-17 18:15
---

Researchers from ETH Zurich and Università della Svizzera italiana have found weaknesses in four popular cloud password managers that could let an attacker who controls the vendor's server read or tamper with users' vaults. Help Net Security reported the research on 17 February 2026. The study covered Bitwarden, LastPass, Dashlane and 1Password.

## The threat model

Password managers that sync through the cloud promise "zero knowledge": the vendor stores the encrypted vault but should not be able to read it. The researchers tested that promise against an attacker who has taken over the server that stores the encrypted vaults, for example through a breach or an insider. Several of the attacks need little or no action from the user, sometimes only a normal login or sync.

## How many attacks

The team describes 12 attacks against Bitwarden, 7 against LastPass, 6 against Dashlane and 3 against 1Password. They fall into four groups:

- key escrow, used for vault or account recovery,
- encryption of individual vault items,
- sharing of credentials between users,
- backwards compatibility with older clients.

The underlying problems include missing authentication of keys, a lack of authenticated encryption, poor separation between keys and support for old cryptography. Kenneth Paterson, who leads ETH Zurich's Applied Cryptography Group, is among the researchers quoted in the coverage.

## What the vendors say

All four vendors were told about the findings many months before publication and have fixed some of the issues. Checking that a public key really belongs to the right person or device is described as a problem the whole industry has not yet solved. None of the vendors reported evidence that the attacks have been used against customers. 1Password said its team found no new attack paths beyond those already described in its public security white paper and pointed to its use of the SRP protocol for login. LastPass, Dashlane and Bitwarden published their own posts on the changes they made.

## What it means for users

The attacks need control of the vendor's server, so they are not a risk from ordinary phishing or malware on a user's device. They matter because cloud password manager vendors are attractive targets, as earlier breaches have shown. The researchers suggest that clients should be able to force a migration to a new vault format, so that old and weaker formats can be retired. Users should keep their password manager apps up to date so they receive the fixes.
Also reported by: [IACR ePrint (paper)](https://eprint.iacr.org/archive/2026/058/1771279946.pdf)

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/02/17/password-managers-weaknesses-vault-attacks/), 17 February 2026
