---
title: "Claude artifacts can be installed as apps on Mac and Windows"
description: "Installed artifacts get their own window and icon, with permission levels up to full file access."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Split ergonomic keyboard used for programming"
coverCredit: "Photo: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [ai-news, developer-tools]
date: 2026-12-24 00:00
---

Anthropic has added a feature called "Install as app" to Claude. Announced on 24 November and rolling out in beta for Claude on Mac and Windows, it turns an artifact into a desktop app with its own icon that opens in its own window instead of inside Claude.

The process is simple. A user describes the app to Claude, tries it as an artifact and clicks "Install as app". No packaging, code signing, separate API key or extra login is needed. Installed apps can call Claude and the user's connectors, and they update automatically when the artifact is edited. Requests that an app makes to Claude count toward the plan's usage limits.

Apps can also send notifications and add items to the menu bar or system tray if the user allows it. There are three permission levels: Default, which allows only what a browser page can do, App permissions, such as always-on-top windows and global shortcuts, and Full computer access. Permissions apply only to the current version, so Claude asks again after every update. Full computer access is limited to apps the user made, or on Team and Enterprise plans, apps made inside the same organisation. Anthropic does not review apps before installation.

The beta is available on all plans. Users must be online and signed in to open an installed app.

Source: [Anthropic](https://claude.com/resources/articles/install-as-app), 24 November 2026
