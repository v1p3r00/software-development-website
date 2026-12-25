---
title: "To-do app Things 3.26 lets ChatGPT and Claude manage your tasks, with a privacy caveat"
description: "Cultured Code has opened a public beta that links Things to AI assistants. On the Mac they get full access to your tasks, on phones they can only add new ones."
cover: "/images/library/lib-business-office/cover.webp"
coverAlt: "Open-plan office with people at their desks"
coverCredit: "Photo: VeronicaTherese / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:OpenPlanRedBalloon1.jpg"
tags: [it-news, software, ai-tools]
date: 2026-12-25 07:23
image: /articles/things-chatgpt-claude/share.jpg
---

Things, the to-do app that Apple named its 2026 Mac App of the Year, now works with ChatGPT and Claude. Developer Cultured Code released version 3.26 on December 22 with a public beta of the connection, which is open to all Things users. Every AI link is switched off until you turn it on yourself.

## Two connections with different rights

The app uses the Model Context Protocol (MCP), a common way to connect AI assistants to other software. Cultured Code built two servers, and you can enable either or both.

**The local server** runs inside Things on the Mac. An assistant can:

- read your lists and sort the Inbox
- create projects with headings, notes, checklists, tags and dates
- move, reschedule and complete to-dos
- open and arrange Things windows

**The cloud server** runs in Things Cloud and works from the mobile AI apps. It supports ChatGPT, Claude and Grok. It is made for data entry only, so the assistant cannot read your existing lists. It can keep working on the to-dos and projects that it created in the same chat.

9to5Mac gives the example of planning a trip in ChatGPT on an iPhone. The assistant can create a project with a task for each booking and later replace the car rental with train tickets. To check whether you already have a reminder to renew your passport, it needs the local connection on the Mac.

## Your data leaves the Mac

The local server runs on your computer, but that does not keep the data there. Cultured Code warns: "you are giving your AI app, and the company that provides it, full access to your Things data." Anything the assistant reads during a chat becomes part of the chat history on the provider's servers. The company advises users to read the privacy policy of their AI provider first.

## How to start

Both connections need Things 3.26 and some manual setup, described on the Cultured Code help pages. Before using the cloud server, update Things on every device. 9to5Mac warns that older versions can no longer sync afterwards.

Things already gained support for Apple's Siri AI in September. TechCrunch sees the new version as part of a wider trend and notes that Todoist, Notion, Asana and ClickUp also support MCP.

## Why it matters for your business

An assistant that turns meeting notes into a project saves typing. The risk is in what else sits on the list. Client names, deadlines and internal plans are often in a to-do app, and with the local connection the AI provider can receive all of them.

For work use, the cloud server is the more careful choice because it cannot read existing tasks. Before anyone enables the local one, decide which AI accounts employees may use and whether client data may be shared with them.

Sources: [TechCrunch](https://techcrunch.com/2026/12/24/popular-to-do-app-things-now-works-with-chatgpt-and-claude/), [9to5Mac](https://9to5mac.com/2026/12/22/things-3-26-chatgpt-claude-mcp/), [Cultured Code](https://culturedcode.com/things/blog/2026/12/hi-there-mcp/)
