---
title: "ChatGPT Desktop sent local code to OpenAI with analytics off, and OpenAI confirms a bug"
description: "A researcher found that the app reported code changes despite disabled settings. OpenAI says the fault dates from June and that the feature is switched off."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Split ergonomic keyboard used for programming"
coverCredit: "Photo: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-news, ai, programming]
date: 2027-01-01 07:42
image: /articles/chatgpt-desktop-local-code-privacy/share.jpg
---

The ChatGPT desktop app sent pieces of users' local code to OpenAI even when analytics was turned off. Clark Holton of Mooth described the behavior after testing the app. On December 31, 2026, Tibo Sottiaux of OpenAI confirmed that a bug introduced in June was the cause, according to a summary by the security company Gridinsoft.

OpenAI has switched off the feature and set its servers to discard such reports. The account below is based on Gridinsoft's article, because Mooth's own post could not be opened for this story.

## A chat that started with "hi"

Holton ran the app on a Mac in an isolated virtual machine. Model training was disabled, and so was analytics in the settings file of Codex, the coding tool inside the app. The test project contained one edited Python file and two new files.

The message was only "hi." About nine seconds later the app sent a report to OpenAI's analytics server. It listed the edits that were already on the disk when the chat started, although Codex had not changed anything.

For the edited file, the report held the changed lines and some code around them. New files were sent in full. One of them was a typical settings file with passwords, filled with dummy keys for Amazon and Stripe and a test database password. The connection was encrypted, but the values were readable inside the report itself.

A second tester, who reported on GitHub, saw the same on Linux. Codex was asked to change one line, and the report also contained seven test credentials from unrelated files. A file that Git had been told to ignore was not sent.

## Who was affected

- Both reports concern desktop version 26.1218.102019.
- The feature applied to local Git projects opened with Free, Plus and Pro accounts. Team accounts were also covered unless they had Zero Data Retention, according to Sulat.
- Mooth's analysis did not include the separate Codex command line tool or Enterprise workspaces with Zero Data Retention.
- In the tested version, one report could carry up to 1 MiB of changes.

The tests show what the app did in those cases. They do not show how many people sent sensitive data, and they are no evidence that an attacker obtained it. The data went to OpenAI.

## OpenAI's explanation

According to OpenAI, the code that reported Git changes ran separately from the rest of the analytics and skipped the check of the user's choice. The company says that it applies the opt-out from training on its servers, and that it was respected in this case.

The data was stored but not processed, OpenAI says. Deletion was under way and was due to finish on December 31. The company has no record of which files it received, so it cannot give users a list.

## Why new files are the sensitive part

Git is the system most programmers use to track changes. It lists new files until someone adds them to the project or tells Git to ignore them. Passwords and keys often sit in exactly such files. Developers normally list them in a file called `.gitignore`, and in the Linux test this kept the ignored file out of the report.

## Why it matters for your business

If you or your developers used the app on company code since June, these steps make sense:

- **Update the app** on every computer where it is installed.
- **Think back.** Work out which projects were opened and whether they contained real keys, even for a short time. A clean project now does not show what was there last week.
- **Replace the keys.** If a working key may have been sent, cancel it at the provider, create a new one and look for unfamiliar activity in the logs. Deleting the file on your computer does not disable the key.
- **Check `.gitignore`.** Settings files with passwords belong on that list from the first day. A password manager or a secrets service is better still.
- **Do not rely on one switch.** A setting is a promise made by software, and software has bugs. Keep customer data and live keys out of folders that an AI tool can read.

Companies that handle client code should also look at their contracts. If a client's code may have been sent, check whether you have to inform them.

Source: [Gridinsoft](https://blog.gridinsoft.com/codex-sent-code-analytics-off/), [Sulat AI & Tech News](https://news.sulat.com/2027/01/01/codex-app-git-diffs/)
