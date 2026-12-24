---
title: "PyMilvus 3.0.6 on PyPI carried a credential stealer, developers should go back to 3.0.5"
description: "The official Python package for the Milvus database was poisoned for about 30 minutes. A bug stopped the malware before it could send any data."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Developers working on laptops at a hackathon"
coverCredit: "Photo: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-news, programming, supply-chain]
date: 2026-12-24 07:14
image: /articles/pymilvus-pypi-credential-stealer/share.jpg
---

Attackers placed a credential stealer in version 3.0.6 of PyMilvus, the official Python package for the Milvus vector database. The Hacker News reported the incident on December 22. The bad version was available on PyPI, the main store of Python packages, for about 30 minutes before it was removed. The last safe version is 3.0.5.

Milvus is developed by Zilliz. Vector databases like this one are often used in AI applications to search documents by meaning.

## How the attackers got in

The package was published through the project's own release system. According to the report, the attack goes back to a single change made by the project's automation account, `sre-ci-robot`. It added more than 160 lines to the file `pymilvus/__init__.py`.

The attackers then used the existing release process and PyPI Trusted Publishing. That feature lets a project publish without a stored password. It confirms where a package was built, but it cannot tell whether the code inside is harmful.

A test version, 3.1.0rc122, was uploaded to TestPyPI before that.

## What the malware looked for

The code ran as soon as a program imported the package. It searched for:

- cloud credentials
- access tokens for source code services
- environment variables
- sign-in data of AI developer tools, including Claude Code, Gemini CLI, OpenCode and OpenClaw

The data was supposed to go to a server over an unencrypted connection. It did not get that far. "The stealer has a bug. It crashes while collecting files and never reaches the code that sends them," said Kunal Singh of the security company SafeDep.

Aikido, Endor Labs, JFrog, OX Security, Socket and StepSecurity have also published reports on the case.

## A similar attack on Open Interpreter

The Hacker News describes a second case with a similar pattern. An account with write access to the Open Interpreter project added workflows to three repositories. They were after 22 secrets, including release credentials for Apple, Azure and AWS. The account may itself have been compromised.

In both cases, the attackers worked in short-lived branches named with the letter i and a number. The pattern also matches incidents involving Redis, Julia and Bex. The naming resembles that of an AI tool for penetration testing called ARTEX. SafeDep says the evidence does not prove that an AI agent or a single attacker was behind the incidents.

## Why it matters for your business

If your company runs an AI search or chatbot on Milvus, ask your developer to go through these steps today:

- Look for version 3.0.6 in dependency files, installed packages, containers and build logs.
- If it is there, remove it, pin the version to 3.0.5 and rebuild the environment with an empty cache.
- Replace every password, key and token that was reachable from the affected machine. The known bug makes theft unlikely, but replacing keys is cheaper than being wrong.
- Check the access logs of your cloud and source code accounts.

A wider lesson applies to every Python project. Pin exact versions and wait a few days before you accept a new release. In this case, even a delay of one hour would have been enough.

Source: [The Hacker News](https://thehackernews.com/2026/12/hackers-abuse-pymilvus-release-pipeline.html)
