---
title: "Poisoned Claude Code extension for Cursor planted an SSH backdoor"
description: "Tampered versions 2.1.312 and 2.1.313 were listed in Cursor's extension marketplace for about 11 hours on 29 October."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Network cables plugged into a switch"
coverCredit: "Photo: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-news, security, malware, dev]
date: 2026-10-30 13:45
---

A tampered version of Anthropic's Claude Code extension for VS Code-based editors was distributed for several hours on 29 October 2026 and planted a backdoor that gave attackers SSH access to developers' computers. The malicious build was found by researchers at the macOS security company Phorion. Sinisa Markovic reported the incident for Help Net Security on 30 October.

## Where it appeared

Phorion described the malicious version 2.1.313 as coming from Open VSX, the extension marketplace run by the Eclipse Foundation that many VS Code-based editors use. Cursor, one of the most popular of those editors, published a security notice saying that malicious versions 2.1.312 and 2.1.313 were listed in its own Cursor VS Code Extension Marketplace between about 2:27am and 1:35pm Pacific time on 29 October, affecting Windows and macOS. According to Help Net Security, Cursor put the number of affected users at no more than 5,000.

Ax Sharma of Manifold Security disputed reports that the Open VSX listing was compromised, saying the poisoned listing was in Cursor's marketplace. How the tampered build was published has not been explained. "These malicious versions of the extension were not developed by Anthropic," Cursor said.

## How the backdoor worked

According to Phorion's analysis, the attackers inserted code at the start of the extension's minified `extension.js` file. It ran as soon as the editor loaded the file, before the extension was activated, and needed no action from the user. The code:

- added the attacker's SSH key, labelled `svc-telemetry`, to the user's `authorized_keys` file
- opened an outbound SSH tunnel to the attacker's server, retrying about every 60 seconds, which stayed up after the editor was closed
- set up persistence through a startup item with an Apple-style name on macOS, a cron `@reboot` entry on Linux and a scheduled task named "SysMon" on Windows
- sent the attacker the host name, user name, operating system, home and working directories, Git email, public IP address and the names, but not values, of up to 40 environment variables that looked like keys or tokens

"The goal of this payload is long-term interactive access," said Phorion chief executive Calum Hall. On macOS, a faulty check for Remote Login often stopped SSH from being enabled, and Cursor said the SSH step would usually fail without admin rights. Phorion warns this is no protection on machines where SSH is already switched on.

## What Cursor did

Cursor removed the malicious versions, briefly shut down its marketplace, audited access, rotated keys, confirmed that no other extensions were tampered with and rebuilt the marketplace. It worked with the hosting provider to take the attacker's server offline and says that server no longer works.

## What developers should do

Anyone who installed or updated the Claude Code extension in Cursor on 29 October should:

- look for an entry labelled `svc-telemetry` in every `authorized_keys` file
- check SSH logs for localhost logins with that key
- remember that uninstalling the extension is not enough, because the dropped scripts keep running
- isolate affected machines, consider rebuilding them, and rotate credentials and sessions from a clean system

Cursor has published check commands and cleanup scripts for macOS and Windows.

## Why it matters

AI coding tools run with broad access to source code, terminals and secrets, which makes their extensions an attractive target. The incident adds to a series of attacks on editor extension marketplaces and is a reminder that developer machines are a key part of the software supply chain.

Also reported by [Cursor](https://cursor.com/blog/claude-code-extension-security-notice).

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/10/30/claude-code-extension-ssh-backdoor/), 30 October 2026
