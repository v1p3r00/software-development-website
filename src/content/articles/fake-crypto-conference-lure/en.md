---
title: "Fake crypto conference invite targets security researchers"
description: "An impostor posing as a crypto news staffer used Google Docs to deliver malware."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Network cables plugged into a switch"
coverCredit: "Photo: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-news, security, malware]
date: 2026-08-20 23:15
---

Someone has been targeting cybersecurity professionals with invitations to a crypto conference that does not exist. The campaign ran around the Black Hat and Def Con conferences in Las Vegas in August 2026 and used a real Google Doc as the bait. Security firm Huntress described it in a blog post, and TechCrunch reported it on 20 August.

## How the approach worked

The attacker posed as a staff member of a well-known crypto news website and claimed the site was organising a conference. Contact started on X, through public replies and then direct messages. Targets who showed interest received a link to a genuine Google Doc that looked like a planning document for the event.

The trick was inside the document. A Google Apps Script added a sidebar that made the document appear to be encrypted, and the target was asked to enter a "decryption key" to read it. Entering the key started the chain that led to malware. Because the file sat on Google's own servers, it passed the usual checks that a link to an unknown website might fail.

## Different payloads for Mac and Windows

Huntress found that the payload depended on the target's operating system. Mac users were pushed towards an information stealer for macOS, which collects passwords, browser data and crypto wallets. Windows users received a repurposed remote desktop viewing tool that gives the attacker access to the machine. A fake installer for Ledger, a popular hardware wallet brand, was also part of the kit.

A Huntress researcher played along with the attacker to learn what they wanted, which is how the full chain came to light.

## Who is behind it

Nobody has been named. Security researchers are an attractive target because their machines often hold exploit code, vulnerability details and access to client networks. North Korean state hackers and other government groups have run similar operations against researchers in the past, but neither TechCrunch nor Huntress attributed this campaign to any of them. The owner of the X account did not answer TechCrunch's message, and Google did not immediately comment.

## Lessons for everyone

The campaign combines several common warning signs: an unexpected invitation, a trusted platform used as a delivery channel, and a request to enter a code or run something to "unlock" content. Legitimate shared documents do not need a separate decryption key. Anyone who receives such a request, especially around big industry events when invitations are frequent, should verify the sender through a separate channel before clicking further.

Also reported by [Huntress](https://www.huntress.com/blog/google-doc-sidebar-malware-mac-windows).

Source: [TechCrunch](https://techcrunch.com/2026/08/20/someone-targeted-security-researchers-using-a-fake-crypto-conference-as-a-lure/), 20 August 2026
