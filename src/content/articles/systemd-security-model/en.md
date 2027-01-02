---
title: "systemd spells out which bugs count as security vulnerabilities and which do not"
description: "A new Security Model document lists the boundaries that systemd enforces on Linux. Root, hardening gaps and sudo command lists fall outside them."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Stickers and pins about Linux and free software on a table"
coverCredit: "Photo: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-news, linux, security]
date: 2027-01-02 07:10
image: /articles/systemd-security-model/share.jpg
---

The systemd project has published a document that defines which security boundaries its software protects and which problems it will treat as vulnerabilities. Lennart Poettering began the work, and Phoronix reported on it on January 1, 2027.

systemd starts and manages services on most large Linux distributions, so its definition of a security bug affects many servers. Phoronix expects the text to help with the recent rise in activity linked to AI and large language models, because it makes clear what a legitimate vulnerability is.

## Three terms to keep apart

The document separates three ideas that are often mixed up:

- A security boundary stands between parties with different privileges. If the weaker side can do something it should not be able to do to the stronger side, that is a vulnerability.
- Hardening makes attacks more difficult. A gap in it is "an ordinary bug, not a vulnerability".
- Safety features protect people from accidents and their own mistakes. They are not built to stop an active attacker.

## What systemd trusts

The project trusts the Linux kernel to keep its promises. It also trusts root fully. There is no boundary between root and the first process of the system, so a problem that only root can trigger does not normally count. Secure Boot, the initial boot environment and factory reset are the named exceptions.

Configuration in /etc and /usr is trusted, because only root can write there. Home directories and /tmp are not. The boot partition is not trusted either, since it has no access control and could be changed from another operating system on the same computer.

Among the boundaries that systemd does enforce are those between ordinary users and the system, between two users, between the host and virtual machines, and between the network and the system. Containers are covered when they use user namespaces.

## Warnings for administrators

Some parts are useful even for people who will never report a bug. The document says the user ID is the real boundary on Linux. Programs running under the same account can interfere with one another. If you run software you do not trust, you should not use sudo or systemd's own run0 from that account.

It is equally direct about configurations that let users run only selected commands through sudo, for example a status check of one service. "We think this model is flawed, and make no guarantees about it", the authors write. Programs can start editors, pagers and other helpers, which may open a way around the restriction.

According to Phoronix, memory errors, failed assertions, features marked as experimental and faults in outside programs that misuse systemd's interfaces are not vulnerabilities by themselves either.

## Stricter rules for reports

The project's reporting guide now refers to the new document. A valid report needs a complete, working example on the current development version, and it must show that a boundary is really crossed. The guide notes that most maintainers are volunteers with a heavy load of reviews.

The text calls itself a living document and says it is not complete. If something is missing from it, that does not decide the question in either direction.

## Why it matters for your business

If you run Linux servers, use the document as a checklist. Review sudo rules that allow single commands, because they may offer less protection than you expect. Give services separate accounts, since separation by user ID is what systemd counts on.

The text also helps when a scanner or a consultant reports a systemd problem. Ask which boundary the finding crosses. A missing hardening option is worth fixing, but it can wait for normal maintenance, while a real privilege escalation cannot.

Source: [Phoronix](https://www.phoronix.com/news/systemd-Security-Model), [systemd Security Model](https://raw.githubusercontent.com/systemd/systemd/main/docs/SECURITY_MODEL.md), [systemd reporting guide](https://systemd.io/SECURITY/)
