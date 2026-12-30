---
title: "WhatsApp and Signal polls can show different results to members of the same group"
description: "Researchers at the 40C3 conference showed how one member can send different messages and poll results to others. The encryption itself was not broken."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Work tables in the contest area of a hacker conference"
coverCredit: "Photo: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-news, security, apps]
date: 2026-12-30 07:36
image: /articles/whatsapp-signal-poll-flaw-40c3/share.jpg
---

One member of a WhatsApp or Signal group can make other members see different versions of the same message or poll. Researchers Aljosha Judmayer and Gabriel Gegenhuber demonstrated this on December 27, 2026 at the 40C3 hacker conference in Hamburg. iMessage and Threema are affected as well, Notebookcheck reports.

End-to-end encryption, which ensures that only the participants can read a chat, was not broken. Outsiders still cannot see the messages. The problem is that encryption alone does not guarantee that everybody in the group receives the same content, and the apps give no clear warning about it.

## What the demonstration showed

According to the German site Heise, cited by Notebookcheck, about 200 people in the audience joined a test group and saw different content for the same message. The details differ from app to app:

- **WhatsApp:** the creator of a poll could show some members the opposite question, and their votes still counted.
- **Signal and Threema:** the creator could change the order of the options for each recipient, so a vote appeared next to another option for other members.
- **Threema:** the creator could also set any final result when closing a poll.
- **iMessage:** a vote could appear under the wrong name in the overview, although the detailed view was correct.

## Who can do this

The attacker has to be in the group, or must have taken over the account of someone who is. It cannot be done with the ordinary buttons of the apps, because the researchers used modified versions. Notebookcheck found no reports of the method being used in real attacks.

The work was done at the University of Vienna and the research centre SBA Research. The paper, "Send and Pretend: Exploiting Transcript Consistency Issues in End-to-End Encrypted Group Chats", was presented at the USENIX Security 2026 conference.

## What the app makers say

The researchers informed the four providers in early February 2026 and published the paper in the summer. Judmayer told the German broadcaster ZDF that all four confirmed the findings and fixed smaller poll bugs. Some of the methods may therefore no longer work, but it is not clear which.

The underlying problem remains. No provider plans to redesign its group chats in the near future. According to Heise, WhatsApp and Signal classified it as something they will not fix.

## What it means for you

There is no reason to stop using encrypted messengers. A poll about where to have dinner is still fine. Be more careful when a group vote decides about money, an election in a club or a matter at work.

- Confirm the result by phone or in person, and ask each member how they voted.
- Do not treat a screenshot as proof for the whole group. It only shows what appeared on one phone.
- Look through the member list from time to time and remove people nobody knows. A friend's account can also be taken over, so an odd message deserves a call.
- For company decisions, use a tool that keeps a central record, such as a shared document or a voting system, and note the result in the minutes.

Source: [Notebookcheck](https://www.notebookcheck.net/WhatsApp-and-Signal-polls-can-show-group-members-different-results.1490899.0.html), [USENIX Security 2026](https://www.usenix.org/conference/usenixsecurity26/presentation/gegenhuber)
