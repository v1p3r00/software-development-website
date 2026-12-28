---
title: "Mistral confirms an intruder reached some users' Vibe coding sandboxes in November"
description: "Sandboxes created on November 3 and 4 may have exposed GitHub code, files and secrets. Mistral told affected users on December 24. Here is what to change."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Aisle between server racks in a data center"
coverCredit: "Photo: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [it-news, security, ai]
date: 2026-12-28 07:47
image: /articles/mistral-vibe-sandbox-breach/share.jpg
---

French AI company Mistral has confirmed that an unknown third party gained access to some of the cloud workspaces of its Vibe coding assistant. The affected sandboxes were created on November 3 and 4. Users were told by email on December 24, and the company confirmed the incident to the news agency AFP on Sunday, December 27.

## What may have been exposed

Vibe is the product that was called Le Chat until May. When it works on code in the browser, it starts a sandbox, a temporary computer in the cloud where it can open files and run programs.

According to ActuIA, which quotes the email, Mistral's internal investigation "has just confirmed unauthorised access by an unidentified third party to a limited number of Vibe sandboxes". The following may have been inside:

- source code loaded from GitHub
- files uploaded by the user
- the content and history of sessions
- passwords, keys and other secrets stored in the workspace

"We cannot confirm precisely what data was present in each sandbox," the company wrote. It has not been established that anything was copied.

## What Mistral did

Startup Fortune, citing AFP, writes that the access was contained within hours. Mistral revoked the stolen system credentials, shut down the affected environments and strengthened the platform. The company says that sandboxes created before or after the two days are not at risk, and neither is anything shared with Vibe after November 4.

## What is still unclear

Mistral has not said how many people are affected, how the intruder got in or when it noticed the attack. ActuIA points out that 50 days passed between November 4 and the email.

European data protection rules normally give a company 72 hours to notify the authority after it becomes aware of a personal data breach. Since the date of discovery is not known, it is not possible to say whether this deadline was met. As of December 27 the public list of Mistral's security advisories did not mention the case.

The GitHub connection deserves particular attention. ActuIA cites Mistral's documentation, according to which every Vibe Code sandbox on the web receives a GitHub token. It can read the selected repositories and also push code to them. Nobody has said whether the intruder reached such a token.

In May Mistral was hit by a different incident, when tampered developer packages were distributed in a supply chain attack. No connection between the two has been established.

## What to do if you used Vibe on those days

- Replace every password, API key and token that could have been in the sandbox, even if you did not receive an email.
- Look through the GitHub branches and commits created since November 3. A revoked token does not undo changes that have already been pushed.
- Check your cloud and GitHub accounts for unusual sign-ins.
- If you no longer use the connection, remove Mistral's app in the GitHub settings.

## Why it matters for your business

AI coding assistants now receive the same access as an employee, often with less supervision. A sandbox protects your own computer, but whatever you put into it is stored at the provider.

Give such tools only the repositories they need. Use test keys with limited rights and keep production secrets out of the project folder, which is also what Mistral recommends. Keep a list of the AI services connected to your code, so that when a message like this arrives you know within minutes which keys to replace. If personal data of your customers was in the sandbox, ask your data protection adviser whether you have a duty to report it yourself.

Sources: [ActuIA](https://www.actuia.com/en/news/mistral-ai-warns-some-vibe-users-of-an-intrusion-in-early-november/), [Startup Fortune](https://startupfortune.com/mistral-ai-says-an-intruder-got-into-some-users-vibe-coding-sandboxes/)
