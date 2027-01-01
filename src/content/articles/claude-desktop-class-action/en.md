---
title: "Two Claude subscribers sue Anthropic over the hidden device check in Claude Desktop"
description: "The proposed class action alleges that Umber Finch inspected computers without consent. Anthropic describes it as a limited test against account resellers."
cover: "/images/library/lib-regulation-court-2/cover.webp"
coverAlt: "Wood-panelled courtroom"
coverCredit: "Photo: Brandonrush / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Boone_County_Courthouse_Courtroom.jpg"
tags: [it-news, ai, regulation]
date: 2027-01-01 07:44
image: /articles/claude-desktop-class-action/share.jpg
---

Two Claude subscribers filed a proposed class action against Anthropic on December 30, 2026, in the federal court for the Northern District of California. They allege that a hidden component of the Claude Desktop app, known as Umber Finch, inspected computers without their owners' consent. Notebookcheck reported on the 56-page complaint.

The allegations have not been tested in court, and no class has been certified. As of December 31, Notebookcheck had found no public response from Anthropic to the lawsuit itself.

## What the complaint alleges

The plaintiffs live in Texas and Michigan. Their complaint makes 11 claims under the laws of California, Texas and Michigan. It says Anthropic distributed the program through routine Claude Desktop updates and did not ask users for permission. One line quoted in the coverage sums up the argument: "It asked Anthropic. It never asked the customer."

The lawsuit proposes two groups of affected people:

- those whose computers received the software
- those whose computers were actually inspected

The distinction matters. The complaint concedes that having the file installed does not prove that either plaintiff's computer was checked. For that reason the inspection claims are made in the alternative, which means they apply only if it turns out that a check took place.

## What the plaintiffs want

They ask for damages and restitution, and for limits on linking accounts with each other. They also want proof that the collected data has been deleted, and separate consent before any future inspection.

## Anthropic's account

Anthropic has explained the component itself, though Notebookcheck found no comment from it on the lawsuit. According to the company, the test ran from December 15 to 27 and reached fewer than 10% of the Free, Pro, Max and Ultra accounts that use Claude Desktop. It says the aim was to find accounts that were created in bulk and resold.

The company lists these types of data:

- device identifiers and hardware details
- security settings
- use of a VPN or proxy
- location settings
- signs of remote access or management by an employer

Anthropic says it did not read chats, documents or typed content. It admits that the code was "broader than the test required" and says the data is being deleted, except where the law requires it to be kept. Addy Osmani, who works on Claude Code, apologized on December 29 for the lack of transparency, Notebookcheck writes, citing Business Insider.

## How the case began

Outside developers found the component in late December and described what it was able to read. Anthropic then removed it from the app. We covered the technical details and the versions concerned in [our earlier article](/articles/claude-desktop-device-check/).

Some critics called the component spyware. That is their description, and a court has not ruled on it.

## What comes next

Anthropic can now answer the complaint or ask the court to dismiss it. A judge would have to certify the class before the case could proceed on behalf of other users. Most proposed class actions take months or years to reach that point, and many end earlier in a dismissal or a settlement. Users do not have to do anything for now.

## Why it matters for your business

- **Update the app.** If your team uses Claude Desktop, check that no old version is left on any computer.
- **Keep a record.** Note which computers had the app between December 15 and 27. If you need to know whether one of them was checked, ask Anthropic in writing.
- **Look at your own software.** If your product collects data about a customer's device, say so clearly before it happens and collect only what you need. An anti-fraud purpose does not remove the duty to inform people under rules such as the GDPR.
- **Ask suppliers the same question.** Find out what their desktop programs read from company computers and how long they keep it.

Source: [Notebookcheck](https://www.notebookcheck.net/Anthropic-hit-with-class-action-lawsuit-after-Claude-Desktop-secretly-scanned-users-PCs.1492758.0.html)
