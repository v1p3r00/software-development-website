---
title: "Ledger tells Taproot users to move bitcoin after signing flaw exposes private keys"
description: "A bias in Ledger's SDK randomness can leak private keys after many signatures. Taproot users on Bitcoin app versions before 2.6.0 and seven other apps are told to move funds."
cover: "/images/library/lib-crypto-2/cover.webp"
coverAlt: "Bitcoin medallion being put into a wallet"
coverCredit: "Photo: CryptoWallet.com Images / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Bitcoin_Medallion_in_Wallet.jpg"
tags: [it-news, security, crypto, hardware-wallets]
date: 2026-12-13 07:48
image: /articles/ledger-taproot-signing-flaw/share.jpg
---

Hardware wallet maker Ledger has urged some users to move their cryptocurrency after confirming a flaw that can let an attacker work out a private key once that key has signed enough transactions. The warning, published on Friday, covers Bitcoin Taproot accounts that sent funds with a Ledger Bitcoin app older than version 2.6.0, along with seven other apps: Kaspa, Qtum, Acre, Babylon Vault, Core, Hashi and Solar.

Recovery phrases are not affected, according to Ledger. The company says the problem sits in software, not in the hardware random number generator of the Secure Element chip.

## What went wrong

The root cause is a randomness API in Ledger's shared SDK. When the SDK converted the Secure Element's random output into the numeric range needed for signing, it did so unevenly. "The bias is small but with enough signatures from the same key, it can be exploited to recover that key," Ledger said, as quoted by The Hacker News. The company has not said how many signatures are needed.

Galaxy Research estimates that a key appeared exposed after about 55 signed inputs from one address. According to Cointelegraph, Galaxy counted about 52,000 Taproot addresses holding 1,211 BTC that had each signed at least that many inputs. Galaxy also said the issue is "almost certainly specific" to Ledger's Bitcoin app and not a weakness in Bitcoin itself.

Native SegWit (bc1q), nested SegWit, legacy accounts and Taproot accounts that only ever received bitcoin are not at risk, Ledger says.

## Suspected thefts and a quiet November fix

The numbers on possible exploitation are still moving. Ledger's own interim figure is about 1 BTC in transactions "consistent with potential exploitation." Galaxy Research counted 25 withdrawals worth 5.67 BTC, up from 22 withdrawals and 1.1 BTC earlier the same day. Blockchain analytics firm Bitquery counted 22 emptied Taproot addresses holding 1.19 BTC in the ten days before the warning. The Hacker News notes that the counts use different methods, may overlap, and cannot prove theft on their own.

The issue drew wide attention after Robert Clarke, co-founder of Satflow, warned on X earlier in the week, having helped people whose Taproot funds were drained. Ledger confirmed the problem about 11 hours later.

The fix itself is older. A code change that adds extra randomness to Taproot signing, in line with BIP-340, was proposed publicly on GitHub on 8 October and merged on 19 October. It shipped in Bitcoin app 2.6.0, dated 12 November, whose changelog does not mention it. Ledger told Cointelegraph that the release was "a general security hardening, rather than a response to any potential exploit." Ledger has not said when it first learned of the weakness or whether it will compensate affected users.

## What Ledger tells users to do

- Taproot accounts on Nano S Plus, Nano X, Nano Gen5, Flex or Stax that sent with an older app: update to Bitcoin app 2.6.0 in Ledger Wallet, installing a Ledger OS update first if prompted, then move the Taproot funds. Ledger recommends a new recovery phrase on a device running 2.6.0. At minimum, move funds to a different account or a bc1q address. Moving to the next address in the same Taproot account is not enough.
- Nano S owners: move Taproot funds to a native SegWit (bc1q) account with a fee high enough for quick confirmation and stop using Taproot on that account.
- Ordinals, inscriptions or Runes: move these first to a new recovery phrase in a wallet that supports them.
- Users of the seven other apps: install the Ledger OS update, reinstall the apps, and move funds from heavily used addresses to a new account.

Updating alone does not protect an address that has already signed, because past signatures are public on the blockchain.

## Why it matters for your business

Companies holding bitcoin in Ledger Taproot accounts should check signing history now and move funds from any address that has sent repeatedly. Treat the update as step one, not the fix. Verify every destination address on the device screen. Ledger says it never sends direct messages or update links and never asks for the 24-word recovery phrase, so any such message is a phishing attempt. More broadly, the case shows that a firmware changelog may not reveal a security fix, so custody teams should follow vendor security channels directly.

Source: [The Hacker News](https://thehackernews.com/2026/12/ledger-urges-affected-users-to-move.html), [Cointelegraph](https://cointelegraph.com/news/ledger-bitcoin-taproot-flaw-patched-november)
