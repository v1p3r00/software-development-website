---
title: "Attacker breaches W3C through its HTML validator, all account passwords reset"
description: "A critical flaw in the Nu HTML Checker opened the way to password hashes, staff email and source code. Anyone running the tool should install version 26.12.22."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Program code on a computer monitor"
coverCredit: "Photo: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-news, security, web-development]
date: 2026-12-24 07:43
image: /articles/w3c-breach-html-checker/share.jpg
---

An attacker broke into the systems of W3C, the organization that develops web standards, on December 19 through its public HTML validator. The intruder moved between internal servers for about 32 hours. W3C disclosed the incident on December 21 and reset the passwords of all W3C accounts.

## How the attack unfolded

The entry point was the Nu HTML Checker, the open source program behind the validator. The attacker used a flaw in it to run commands on W3C's servers. SSH keys and passwords found there opened further systems. Among them were credentials used by the configuration and backup systems.

On December 20, an alert reported an access token that W3C had not created. The team then shut down the affected services, revoked the stolen keys and blocked the attacker's addresses. "We have seen no attacker activity since 20 December at 16:40 UTC," W3C writes, which is 5:40 p.m. in Budapest.

## What was exposed

W3C treats everything the attacker could read as exposed. That includes:

- hashed passwords of W3C accounts, which were copied
- internal databases with records of members and participants
- staff and board email, with some mailboxes read or copied
- internal documents, support tickets, source code and configuration

The passwords were not stored in plain text, but the hashes can be attacked offline. W3C has not said how many accounts or mailboxes are affected.

The attacker searched the mail for payment, banking and cryptocurrency terms, which suggests a financial motive. W3C has no evidence so far that the data has been misused. It also says it checked its specifications and published documents and found that none had been changed.

## The flaw affects others too

The Nu HTML Checker can also be run on your own server, so the problem goes beyond W3C. The flaw is rated critical, with a CVSS score of 9.8, and an attacker needs no login. It is tracked as GHSA-h42g-x9f9-rgvr and has no CVE number.

The service accepted a validation schema from any address named in a request. A specially written schema could then call system commands or read files on the server. Version 26.12.22 closes the hole. It accepts only the schemas loaded at startup and drops support for the Schematron format.

According to The Hacker News, web services started from vnu.jar, vnu.war, the npm package or the Docker image were open to command execution. With the Maven package in its default setup, files could be read, but commands were refused. The command line version is not affected by itself, unless another program passes it schema addresses from untrusted users.

## What comes next

The HTML validator stays offline until it is fixed and better isolated from other systems. W3C has also suspended five other services as a precaution, including the CSS Validator and the Link Checker. It is replacing its credentials, has begun notifying authorities and promises a fuller report when the investigation ends.

## What it means for you

If you have a W3C account, set a new password on the official account recovery page. Change it everywhere else you used the same one. Be careful with emails that seem to come from W3C and ask for an urgent payment or announce new bank details, even if they quote a real conversation. W3C says it will never ask for your password by email.

If you run the checker as a web service, update to 26.12.22 today and assume that the server may have been compromised. Replace every credential that the checker's user account could read. A clean access log is not proof of safety, because the content of POST requests often does not appear there.

If your build process relies on the public W3C validator, expect it to fail for now. A local, updated command line version can replace it.

Sources: [W3C](https://www.w3.org/blog/2026/security-incident-of-19-20-december-2026/), [The Hacker News](https://thehackernews.com/2026/12/hacker-breaches-w3c-via-critical-html.html)
