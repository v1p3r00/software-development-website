---
title: "RPG Stealer poses as a Chrome update on Macs and hijacks logged-in browser sessions"
description: "Jamf found Mac malware that steals passwords, crypto wallets and developer keys. It starts with a command the victim pastes into Terminal. How to avoid it."
cover: "/images/library/lib-hw-mac-mini/cover.webp"
coverAlt: "Apple Mac mini desktop computer"
coverCredit: "Photo: Seasider53 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Mac_mini_2024_(cropped).jpg"
tags: [it-news, security]
date: 2027-01-01 07:01
image: /articles/macos-rpg-stealer-fake-chrome/share.jpg
---

Security company Jamf has described a new malicious program for Macs that pretends to be an update for Google Chrome. RPG Stealer collects passwords, cookies, crypto wallets and developer keys, and it gives the attacker remote control of the computer. Jamf Threat Labs published its analysis on December 29, 2026, and The Hacker News covered it afterwards.

The malware does not get in through a flaw in macOS or Chrome. Victims are persuaded to start it themselves.

## One pasted command is enough

The method is known as ClickFix. A page or message tells the user to copy a command and paste it into Terminal, for example to solve a supposed problem. The command quietly downloads the malware and runs it.

Files fetched this way do not get the quarantine mark that a browser adds to downloads. Gatekeeper, the macOS feature that checks downloaded programs, therefore never examines the file.

The program was also signed with a valid Apple Developer ID issued to a company name. Jamf reported it, and Apple has revoked the certificate. The certificate was valid from December 7, and the first sample reached VirusTotal, a service for checking suspicious files, 11 days later.

## Fake windows ask for the rest

Once running, the malware shows several convincing prompts:

- A window saying that Google Chrome needs a security update. On macOS 27 and later it sends the user to the setting for Full Disk Access.
- A fake system dialog that asks for the Mac password and checks whether it is correct.
- Imitations of Ledger Live and Trezor Suite that ask for the 24-word recovery phrase of a crypto wallet.

## What it takes

According to Jamf, the targets include browser passwords and cookies, the macOS Keychain, password managers, Apple Notes, and messaging apps such as Telegram, Signal, WhatsApp and Slack. It also searches for SSH keys, cloud logins, access tokens for AI coding tools, and files with backup codes for two-factor authentication.

The attacker can open a hidden browser with a copy of the victim's profile. Websites then see a session that is already logged in, so a password or a second factor may not be requested again.

A second program disguised as a system service restarts the malware whenever it is stopped. Jamf does not name a culprit. The control panel is in Russian, but the company's report does not link it to a known group.

## Why it matters for your business

One infected Mac can expose the company's cloud accounts, source code and customer messages. These steps reduce the risk:

- **Never paste commands from a web page or message into Terminal.** Tell everyone on the team, including people who do not write code.
- **Update Chrome only from Chrome.** Open the menu, then Help and About Google Chrome. An update never needs Full Disk Access.
- **Keep recovery phrases off the computer.** A genuine hardware wallet does not ask you to type the phrase into a Mac.
- **Do not store backup codes as plain files** in Documents or Downloads.

If you suspect an infection, disconnect the Mac from the network and ask a specialist for help. Use a different, clean device to change passwords, and sign out of all active sessions, because a new password does not always end a stolen one. Replace SSH keys and cloud tokens, check access logs, and move funds from affected wallets to a new one.

Source: [Jamf Threat Labs](https://www.jamf.com/blog/rpg-stealer-signed-macos-stealer/), [The Hacker News](https://thehackernews.com/2026/12/new-macos-rpg-stealer-poses-as-chrome.html)
