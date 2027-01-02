---
title: "WhatsApp for Mac can log 198 details about a single chat, researchers say"
description: "Symbolic Software found no break in the encryption of messages. Its criticism is about metadata, and it could not verify how much reaches WhatsApp."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Network cables plugged into a switch"
coverCredit: "Photo: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-news, security, privacy]
date: 2027-01-02 07:12
image: /articles/whatsapp-mac-metadata-study/share.jpg
---

WhatsApp for Mac contains code that can build a detailed record of your relationship with another person without reading your messages, according to an analysis by Symbolic Software. The Paris cryptography consultancy took apart version 27.1.19 of the app and published its findings on December 30, 2026. One analytics record has 198 fields for a single conversation.

The content of messages stays protected. "We found no break in WhatsApp's end-to-end encryption," the authors write. Their criticism concerns metadata, which is information about a conversation such as who wrote, when and how often.

## What the app can record

According to the analysis, the code covers the following, among other things:

- how many messages were sent and read in a chat
- how often you opened the other person's profile, and whether they are in your contacts
- your average response time
- that you started typing and then cleared the text, without the words themselves
- the loudness, background noise and pauses of voice notes
- attempts to take a screenshot of View Once media
- how many locked chats you have and how often you open the folder
- missed, rejected and connected calls

Chats appear under a scrambled ID that changes every month. Seven different reports can share the same ID, so in theory they could be linked. The researchers did not observe WhatsApp doing this.

## What the study does not prove

The researchers ran parts of the app's code with invented data. This shows what a record would contain. It does not show what WhatsApp's servers actually receive, and the authors say they could not verify this for a number of events. They also found no evidence that individual rows of the local contact history are uploaded.

The news site Sulat points to another important detail. The 198-field record sits behind a switch in the code that is off by default. It is not clear who can change it or whether it is on for anyone. The switch does not appear in the app's menus.

The study covers the Mac app only. Nothing in it says that the iPhone or Android version works the same way. Symbolic Software itself sells security reviews.

## What WhatsApp says

Sulat found no public reply from WhatsApp or Meta to the analysis. We did not find one either.

The privacy policy does say that WhatsApp collects information about how you interact with others, including the time, frequency and duration. According to Sulat, it does not mention profile visits, cleared drafts or background noise. WhatsApp's help pages also say that it does not keep records for everyone of who messages whom.

Clear information has been an issue for WhatsApp before. In 2021 the Irish data protection authority fined it 225 million euros over how it explained its use of data.

## Why it matters for your business

Many small companies talk to customers on WhatsApp, often from a computer. Encryption protects what you write. It does not hide that you are in contact with someone, and that alone can be sensitive for a lawyer, a doctor or an HR department.

- **Turn off read receipts** if you do not need them. The app then skips measuring how long messages stayed unread. You will also stop seeing other people's receipts.
- **Do not expect locked chats to hide activity from WhatsApp.** They protect you from someone who picks up your device.
- **Request your account information** in the phone app under Settings, Account. It shows part of what WhatsApp stores.
- **For sensitive contacts, consider Signal.** By its own account, it keeps only the date an account last connected.
- **Check your backups.** End-to-end encryption for backups on iCloud has to be turned on by hand.

Source: [Symbolic Software](https://symbolic.software/blog/2026-12-30-whatsapp/), [Sulat](https://news.sulat.com/2026/12/31/whatsapp-metadata-logging/)
