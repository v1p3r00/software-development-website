---
title: "CISA releases ScubaGear 2.0 and ScubaGoggles 1.1"
description: "The open-source tools check Microsoft 365 and Google Workspace settings against CISA's security baselines."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Network cables plugged into a switch"
coverCredit: "Photo: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-news, security, open-source, government]
date: 2026-10-28 11:45
---

The US Cybersecurity and Infrastructure Security Agency (CISA) has released ScubaGear 2.0 and ScubaGoggles 1.1.0, two free tools that check whether Microsoft 365 and Google Workspace tenants are configured securely. Help Net Security reported the releases on 28 October 2026. CISA calls ScubaGear 2.0 the most comprehensive update since the tool first appeared in October 2022.

## What the tools do

Both tools come from CISA's Secure Cloud Business Applications project, known as SCuBA. The project writes security baselines, lists of recommended settings, for the cloud office suites that US federal civilian agencies use. The tools compare a tenant's real settings against those baselines and produce a report. They are open source and anyone can run them, not only government agencies.

## ScubaGear 2.0 for Microsoft 365

ScubaGear works in three steps. It reads the configuration of a Microsoft 365 tenant, compares the settings with policies written in Rego, the language of the Open Policy Agent, and writes the results as HTML, JSON and CSV. The baselines cover Entra ID, Defender for Office 365, Exchange Online, OneDrive for Business, Power BI, Power Platform, SharePoint Online and Teams.

The main change in 2.0 is that the tool now talks to every supported Microsoft 365 product through direct REST API calls. CISA says this makes assessments faster and more accurate. The work happened step by step: version 1.6.0 moved Entra ID to direct Microsoft Graph calls, and 1.8.0 did the same for SharePoint and Power Platform. CISA counted more than 30,000 downloads of ScubaGear in 2024.

## ScubaGoggles 1.1.0 for Google Workspace

ScubaGoggles, launched in 2023, exports settings through Google's Admin SDK and other Google APIs and checks them against baselines for Gmail, Calendar, Chat, Classroom, Drive and Docs, Meet, Sites and Groups for Business. Version 1.1.0 adds a baseline for assured controls, Google's set of data sovereignty and access controls, and more checks for the Gemini AI assistant. According to CISA, "Resource-strapped teams can deploy a new, high-confidence set of controls tailored specifically for GWS environments."

## Why it matters

Misconfigured cloud tenants are a common way into organisations. Settings such as legacy authentication, external sharing or missing audit logs are easy to miss in large admin consoles. A repeatable scan with a clear report helps small IT teams find those gaps. Both tools are available on GitHub as [ScubaGear](https://github.com/cisagov/ScubaGear) and [ScubaGoggles](https://github.com/cisagov/Scubagoggles).

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/10/28/cisa-scubagear-scubagoggles-update/), 28 October 2026
