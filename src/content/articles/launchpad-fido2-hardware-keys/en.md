---
title: "Launchpad lets developers lock API access to a FIDO2 key"
description: "A stolen login token is useless without the USB security key."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, security]
date: 2026-11-03 19:15
---

Launchpad, the code hosting and build platform that Canonical runs for Ubuntu, now lets developers tie their API access to a USB FIDO2 security key. With the new hardware-bound tokens, a stolen login token is of little use without the physical key. Joey Sneddon reported the change for OMG! Ubuntu on 3 November 2026.

## The problem with saved tokens

Many Ubuntu developers work with Launchpad through command-line tools such as `lp-shell` and `ubuntu-archive-tools`. These tools log in with a saved API token, usually kept in a text file or in the desktop keyring. Anyone who gets hold of that token, including malware on the developer's computer, can act as that developer with all of the token's permissions.

For most users this is a limited risk. Jürgen Gmach of Canonical, who announced the feature on the ubuntu-devel mailing list, wrote that "for most people that is an acceptable risk". Core distribution developers, engineers and package uploaders are a different case. They have much more to lose, and the article notes that their access could make them a tempting target for attackers.

## How the new tokens work

With the new option, the saved token is replaced by a long-lived OAuth refresh grant. On its own, that grant can do very little. To log in, the developer has to plug in the security key, touch it and enter its PIN. Launchpad then issues a short-lived token for normal API requests.

If malware runs while the developer is logged in, it could use the current short-lived token until it expires. It could not request a new one, because that needs the key and the PIN again. The window for abuse shrinks from as long as the token file exists to the lifetime of one short token.

## Requirements and limits

The feature needs:

- a USB security key that supports FIDO2
- the `python3-fido2` package on the developer's computer

NFC keys and passkeys stored on a phone or laptop are not supported at this stage. Setup instructions are in the launchpadlib documentation.

## Why it matters

Attacks on open-source supply chains often start with stolen developer credentials. A compromised uploader account for a large distribution such as Ubuntu could be used to push malicious packages to millions of machines. Binding API access to a hardware key does not stop every attack, but it makes stolen tokens far less valuable, and it gives the developers with the most access a simple way to protect it.

Also reported by [launchpadlib documentation](https://documentation.ubuntu.com/launchpadlib/hardware-tokens.html).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/launchpad-fido2-hardware-tokens), 3 November 2026
