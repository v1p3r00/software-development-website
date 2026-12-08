---
title: "macOS Tahoe 26.4 warns before risky Terminal commands"
description: "Apple aims the feature at ClickFix attacks."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Close-up of an electronic circuit board"
coverCredit: "Photo: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-news, security, apple, phishing]
date: 2026-03-31 15:45
---

Apple has added a warning to Terminal in macOS Tahoe 26.4 that can block pasted commands that look dangerous. The feature targets ClickFix attacks, a social engineering trick in which victims are persuaded to paste and run malicious commands themselves. Help Net Security reported the change on 31 March 2026, after users shared screenshots on Reddit and X.

## What users see

When Terminal detects a suspicious paste, it shows the message "Possible malware, paste blocked," together with the reassurance "Your Mac has not been harmed." Apple has not published a support document about the feature, so it is not clear how the check works or which commands trigger it. Some users report that it does not flag everything copied from the internet.

## How ClickFix works

ClickFix takes its name from fake "Fix It" prompts. They appear while someone is reading a web page or document, or joining an online meeting, and claim that something is broken. To fix it, the victim is told to copy a command and run it, often in PowerShell on Windows or in Terminal on a Mac. The command downloads malware. Because the user runs it by hand, it avoids many of the checks browsers apply to downloaded files.

Variants dress the same steps up as a human verification test, a CAPTCHA or a security update. The technique started on Windows and has since been adapted for macOS, where attackers use it to install programs that steal passwords, browser data and cryptocurrency wallets.

## A fast-growing threat

The security company ESET reported that ClickFix attacks rose by more than 500% in the first half of 2025, making it the second most common attack vector after phishing. The trick works because it turns the victim into the installer: no exploit is needed, only convincing instructions.

## Why it matters

Terminal is a tool that most Mac users rarely open, which makes a sudden instruction to paste something there a red flag that attackers try to hide. A built-in warning at the moment of pasting adds a barrier exactly where the attack depends on the user. It will not stop every case, especially if attackers change their commands to avoid detection, but it raises the cost of one of the most common current techniques.

The simplest advice remains the same: no legitimate website, meeting tool or CAPTCHA asks you to copy a command into Terminal or PowerShell.
Also reported by: [ESET ClickFix report, via Help Net Security](https://www.helpnetsecurity.com/2025/06/26/clickfix-attacks-fakecaptcha-eset-report/)

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/03/31/apple-macos-clickfix-attacks-terminal-warning/), 31 March 2026
