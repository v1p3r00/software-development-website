---
title: "Anthropic launches Sign in with Claude for plugins, apps and websites"
description: "Claude users can now sign up for 22 partner plugins with their Claude account. Developers can add the login button to their own apps and websites."
cover: "/images/library/lib-hw-laptop/cover.webp"
coverAlt: "Backlit laptop keyboard"
coverCredit: "Photo: Gre123gr / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Backlit_Laptop_Keyboard.jpg"
tags: [it-news, ai, developer-tools]
date: 2026-12-17 07:32
image: /articles/sign-in-with-claude-launch/share.jpg
---

Anthropic has launched Sign in with Claude, a login option that lets people create an account or sign in to third-party services with their Claude account. The feature was announced on Wednesday, 16 December, and is in beta on the Free, Pro, Max, Ultra and Team plans. At launch it works with 22 plugins, and developers can also add it to their own apps and websites.

## How it works

Plugins connect Claude to outside apps and tools. Until now, a new user who wanted to add a plugin that Claude suggested in a chat first had to create a separate account with that service. With Sign in with Claude, they can sign up or log in with the Claude account they already use. People who already have an account with a plugin can link it to their Claude account.

The 22 launch partners are Airtable, Apollo, Clerk, Consensus, Descript, Evernote, Harvest, HyperFrames, Lucid, monday.com, Netlify, Runway, Sentry, Supabase, Supermetrics, Vercel, vidIQ, Webflow, Wix, WordPress.com, Zapier and Zoho. HubSpot and Plaud are listed as "coming soon".

Anthropic's help page makes one limit clear: signing in only covers account creation and login. It does not give the user Claude credits or usage from their Claude plan inside the other service. The page does not say what profile data is shared with a plugin when a user signs in.

## What developers need to do

Developers add the option from their plugin's MCP server by creating an app in Claude Console and following Anthropic's documentation. The same button can be placed on the login page of any app or website, not only on plugins. If a developer's customers use Claude Platform, eligible organizations can also link billing.

The feature works alongside auto-connect, which lets Team and Enterprise administrators connect plugins for their whole organization. Enterprise plans are not on the list for the Sign in with Claude beta.

The launch is part of a run of consumer features from Anthropic this month. 9to5Mac notes that the company also introduced Explore, a way to share things made with Claude, on 15 December, along with standalone Mac apps and custom iPhone widgets built with Claude.

Logging in with a big platform account is common on the web, where Google, Apple and Microsoft buttons dominate. Sign in with Claude is aimed at a narrower case: services that people reach from inside an AI assistant.

## Why it matters for your business

- If you offer a Claude plugin, adding Sign in with Claude removes a signup step for new users who find you through a chat.
- You can also add it to your regular login page. Check what account data you receive before you rely on it for customer records.
- Sign-in does not pay for usage. If your service calls Claude, you still need your own API billing or a Claude Platform billing link.
- The feature is a beta. Keep your existing login methods as a fallback.

Source: [9to5Mac](https://9to5mac.com/2026/12/16/sign-in-with-claude-apps-websites-plugins/), [Claude](https://claude.com/resources/articles/connect-plugins-with-claude-account)
