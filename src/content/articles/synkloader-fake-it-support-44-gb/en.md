---
title: "Fake IT support gang moved about 44 GB of company data to the cloud in 80 minutes"
description: "Unit 42 tracked three intrusions at one organization. Employees were persuaded by chat and phone to run remote support tools and the SynkLoader malware."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Cables at the back of a server"
coverCredit: "Photo: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-news, security]
date: 2027-01-01 07:23
image: /articles/synkloader-fake-it-support-44-gb/share.jpg
---

Attackers who posed as IT support copied about 43.8 GB of files from an organization to cloud storage in roughly 80 minutes. Unit 42, the security research team of Palo Alto Networks, observed the activity between November 20 and December 10, 2026. BleepingComputer reported the findings on December 30.

The attackers used a backdoor called SynkLoader. They did not need a software flaw to get in, because employees let them in after a chat or a phone call.

## One organization, three intrusions

Unit 42 describes three intrusions at the same organization, which it does not name. Systems at two other organizations also contacted the attackers' infrastructure. It is unclear how many companies were affected in total.

The pattern began with a message from an external chat account or a voice call. The caller claimed to be from IT support and asked the employee to start a remote support tool, run a command or open an installer.

On November 20, a command downloaded a file whose name suggested an update for Microsoft Defender. It installed SynkLoader and made sure the program would start again later. On December 10, the attackers used a remote support session to run an installer that looked like a normal program.

## How the data left

On November 27 and December 10, the attackers ran the same command with AzCopy. This is a legitimate Microsoft tool for moving files to Azure cloud storage. Because companies use it too, its activity can look like ordinary work.

The command looked for 28 file types changed since January 1, 2019. They included:

- Outlook mailboxes
- Office documents
- database backups
- QuickBooks accounting files
- AutoCAD drawings

The selection shows that the attackers wanted business documents that can be sold or used for blackmail. BleepingComputer notes that ransomware and extortion groups have used AzCopy before. Unit 42 has not linked this case to a named group.

## What SynkLoader can do

The security company Expel described SynkLoader in August 2026. In that case, the attackers wrote to employees on Microsoft Teams as the company's help desk and offered a fake "PowerShell Cleaner."

According to Expel's analysis, the malware can collect details about the computer and the company network, run commands remotely and stream the screen. It can also show a fake Windows 11 lock screen to steal the user's password.

Expel researcher Marcus Hutchins suggested that the tool may be used to prepare ransomware attacks. That is an assessment based on how it measures the size of a company network.

## Why it matters for your business

Eighty minutes is less than a long meeting. If the alarm is checked only the next morning, the files are already gone. The good news is that the first step depends on a conversation, and a clear rule can stop it.

- **Agree on one support channel.** Tell everyone who provides IT help and how they make contact. Any other offer of help should be refused.
- **Call back.** An employee who is asked to install something should end the chat and call the known IT number.
- **Limit external chats.** In Microsoft Teams, an administrator can restrict messages from outside organizations to approved partners.
- **Restrict software installation.** Ordinary accounts should not be able to run unknown installers or remote support programs.
- **Watch large uploads.** Ask your IT provider for an alert when a computer sends an unusual amount of data out, including to well-known cloud services.
- **Reduce old data.** Files from 2019 can be stolen only if they are still on a reachable drive. Archive what you need and delete the rest.

If a lock screen appears unexpectedly, press Ctrl+Alt+Delete or Alt+Tab before typing a password. The fake screen is only a full-screen program, and this can expose it.

If someone has already followed such instructions, disconnect the computer from the network, leave it switched on for the specialists and call IT at once. Change the user's password from another device. An employee who reports a mistake quickly helps more than one who hides it, so make sure nobody fears punishment for speaking up.

Source: [BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-it-support-hackers-moved-44-gb-of-data-to-the-cloud-in-80-minutes/), [BleepingComputer, August 2026](https://www.bleepingcomputer.com/news/security/new-synkloader-malware-pushed-in-microsoft-teams-phishing-campaign/)
