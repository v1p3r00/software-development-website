---
title: "Claude can now sign in to websites with your saved logins on iPhone and Mac"
description: "Anthropic's beta feature is rolling out to paying subscribers in the US. By default you approve every sign-in with a passkey."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Split ergonomic keyboard used for programming"
coverCredit: "Photo: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-news, ai, software]
date: 2026-12-23 07:28
image: /articles/claude-saved-logins-websites/share.jpg
---

Anthropic is rolling out saved logins for Claude, so the assistant can sign in to websites when a task needs it. 9to5Mac reported on December 22 that the feature works in Claude and Claude Duet on iPhone and Mac. It is a beta for Pro, Max and Ultra subscribers in the United States.

## How it works

You ask Claude to do something that requires an account. When it reaches the login page, a sign-in card appears where you enter your username and password. If you tick "Save for next time," Claude can use the login again later. You can store one login per site.

According to Anthropic's help page, saved logins also work in Claude on the web, and the Mac app needs macOS 15 or later. They do not work yet in Claude for Android, Claude for Windows or Claude in Chrome.

## Two levels of permission

There are two modes, set separately for each site:

- **Ask every time** is the default. You approve each sign-in with a passkey, using your face, fingerprint or screen lock.
- **Always allow** lets Claude sign in without asking. Scheduled tasks can then run without you, although you approve each task the first time.

Anthropic recommends 1Password for storing the passkey, or Apple's Passwords app if you only use Apple devices.

## Who can see the password

The two modes also differ in encryption. With "Ask every time," the password is locked with a key that your passkey opens and Anthropic does not hold. With "Always allow," Anthropic holds the key.

The company says the password goes to the website's login page and does not enter the chat. Password fields are hidden from Claude, though it may see the password if the site itself displays it. When Claude uses its cloud browser, the password is entered on Anthropic's servers in both modes. Anthropic can also see which site and username you saved.

"We don't use saved passwords to train our models," the help page says. Saved passwords expire after 90 days and are then deleted from the database. Copies can stay in encrypted backups for up to about three weeks.

## What Claude can do after signing in

Once signed in, Claude can see and use what is in the account. In "Always allow" mode it can act there without asking first. Anthropic advises using that mode only "for sites where you're comfortable with this level of autonomy."

In the cloud browser Claude can stay signed in for up to seven days after the last use. Removing a saved login does not end a session that is already open.

The feature is separate from "Sign in with Claude," which arrived a week earlier and works the other way round. There you use your Claude account to log in to other apps. Anthropic has not said when saved logins will reach other countries.

## Why it matters for your business

An assistant that can log in could collect invoices from supplier portals or check order statuses. If your team gets access, start with accounts that hold little sensitive data and keep the "Ask every time" setting. Where a service allows it, create a separate user with limited rights for Claude, so its actions are easier to trace and to stop. Keep banking, payroll and administrator accounts out of the test. Saved logins do not replace a password manager, because you cannot view or export a stored password.

Sources: [9to5Mac](https://9to5mac.com/2026/12/22/claude-saved-logins-iphone-mac/), [Claude Help Center](https://support.claude.com/en/articles/19073289)
