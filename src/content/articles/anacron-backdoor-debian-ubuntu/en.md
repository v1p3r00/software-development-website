---
title: "Google finds a year-old backdoor in Anacron, shipped with Debian and Ubuntu 26.10"
description: "Anacron versions 2.3-46 to 2.3-53 contain hidden code that can run an attacker's file as root. Debian has reverted it in 2.3-53.1. Here is what to check."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, security, linux]
date: 2026-12-26 07:49
image: /articles/anacron-backdoor-debian-ubuntu/share.jpg
---

Google's security team has found a backdoor in Anacron, a small Linux program that runs scheduled jobs on computers that are not switched on all the time. The hidden code was added to the Debian package in December 2025 and stayed there for about a year. Charlie Schaezlein of Google reported it on the oss-security mailing list in a message dated December 23.

The flaw is tracked as CVE-2026-159651 and has a severity score of 7.0 out of 10. Debian has removed the code and released version 2.3-53.1. Ubuntu published its fix on December 25.

## Which versions are affected

"During an audit of Debian packages, we discovered a backdoor in anacron affecting versions 2.3-46 through 2.3-53," Schaezlein wrote.

According to The Hacker News, the Ubuntu release that contains it is 26.10, with package version 2.3-50ubuntu1. Security developer Matthew Garrett writes that the code also reached Debian Testing and probably other distributions built on Debian. Published checking guides list Kali Linux among the systems to look at, and say that the long-term support releases of Ubuntu are not affected.

## What the backdoor does

The hidden code waits for a file of an exact size in the temporary folder and compares its fingerprint with a value stored in the program. If they match, it runs the file as root, the account with full control of the system.

Only one specific file passes this check, and nobody outside the attacker's side knows what it contains. Google assumes it is a small loader that would fetch or run further code. Garrett describes the problem as a way for someone who already has local access to gain more rights. It does not appear to open the computer directly to the internet.

There is no public evidence that the backdoor was used. It is also not known who is behind it. "Nobody knows who's behind and whether/how was it used," researcher Lukasz Olejnik wrote on X.

## How it got in

The code arrived on December 16, 2025 as part of a fix for a bug that the author of the fix had reported about a month earlier. The change was supposed to add a check of Anacron's files. Garrett notes that another person reviewed it before it was accepted, and argues that blaming the maintainer is unreasonable.

The case recalls the backdoor found in XZ Utils in March 2024. Garrett sees an important difference. This time the code was in the public source repository, so the safeguards introduced after XZ would not have caught it. He also gave the patch to a mid-range AI model, which marked it as suspicious.

## What to do now

- Check the installed version with `dpkg -l anacron`. If the command finds no package, this problem does not affect that machine.
- If the version is between 2.3-46 and 2.3-53, install the updates your distribution offers and check the version again. The corrected version is 2.3-53.1 on Debian and 2.3-50ubuntu1.1 on Ubuntu 26.10.
- If no update is available yet, consider removing the package after you have checked which scheduled jobs depend on it.
- Shared computers, where several people or services can create files, should come first.

Debian maintainer Salvatore Bonaccorso confirmed the step: "While still not known what the specific payload would be, we have reverted the introduced code."

## Why it matters for your business

Anacron is typical of desktops and laptops, so developer machines are the first place to look. Test servers and build machines running a testing release of Debian also deserve a check. A list of installed packages for every machine turns this into a few minutes of work.

An update closes the hole, but it does not show whether someone used it earlier. On machines with sensitive access, review recent logins and scheduled jobs too.

Sources: [oss-security](https://www.openwall.com/lists/oss-security/2026/12/24/12), [The Hacker News](https://thehackernews.com/2026/12/google-uncovers-linux-backdoor-hidden.html), [Matthew Garrett](https://codon.org.uk/~mjg59/blog/p/anacron-was-backdoored-what-now/), [Nacionale](https://www.nacionale.com/en/articles/is-ubuntu-affected-anacron-backdoor-cve-2026-159651-debian-kali-how-to-check), [Computing for Geeks](https://computingforgeeks.com/anacron-backdoor-debian-check-fix/), [Ubuntu USN-9926-1](https://ubuntu.com/security/notices/USN-9926-1)
