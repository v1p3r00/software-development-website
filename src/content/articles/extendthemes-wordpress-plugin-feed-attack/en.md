---
title: "Poisoned notification feeds turn ExtendThemes WordPress plugins into a route for rogue admin accounts"
description: "Attackers altered the vendor feeds behind eight ExtendThemes plugins with about 225,000 installs. The plugin code itself was never changed."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Teams at a capture-the-flag hacking contest at DEF CON"
coverCredit: "Photo: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-news, security, wordpress]
date: 2026-12-10 07:31
---

Attackers have used the notification system of a WordPress plugin vendor to plant hidden administrator accounts on websites, without changing a single line of plugin code. Security firm Wordfence disclosed the supply chain attack, which affects eight plugins from ExtendThemes with a combined total of about 225,000 installations, after learning of it on 6 December 2026 from security researcher Théophile Bellintani.

The plugins regularly fetch promotional notices from servers run by the vendor and show them in the WordPress dashboard. Someone gained control of that feed content. "The attackers did not modify plugin source code on WordPress.org," Wordfence said, according to The Hacker News.

## How the attack works

The affected plugins share a cross-site scripting flaw: they do not escape the "message" field of the notices they download. "An attacker who can alter a vendor notification feed can inject arbitrary web scripts into wp-admin pages," Wordfence's Alex Thomas wrote.

That is what happened. Kubio AI Page Builder, SiteLeads and the two iConvert plugins pull their notices from kubiobuilder[.]com, while Colibri Page Builder, Mesmerize Companion, Materialis Companion and One Page Express Companion use extendthemes[.]com. The four older plugins fetch their feed over plain HTTP, so an attacker on the network path could also inject a notice. The malicious notice confirmed so far runs only in Kubio.

The poisoned notice contains an invisible, deliberately broken image. Its error handler loads JavaScript from a command server at kiingxross[.]com, which then runs in the browser of any logged-in administrator who sees the notice. The script checks whether the site is already infected and, if not, runs two chains at once:

- It creates a visible administrator account with a 16-character password and sends the details to the attacker.
- It installs a fake, inactive plugin called "WP Object Cache Extension," creates a second administrator with a name posing as "support" or "backup," and writes a must-use plugin to `wp-content/mu-plugins/`. That file hides the second account from user lists, lowers the displayed user count by one and removes the account from Wordfence's stored list of administrators.

"The initial delivery required no change to the affected plugin's files and no plugin update," Thomas noted. Wordfence said the malicious feed records show that the attacker controlled the content but do not show how they gained that control.

## Response so far

Wordfence alerted ExtendThemes and the WordPress.org plugins team on 6 December. Reports differ on the scale of the takedown: BleepingComputer said all eight plugins were pulled from the WordPress.org catalogue, while The Hacker News reported that downloads of six were temporarily disabled pending review. ExtendThemes shipped Kubio 2.9.5.1 with a fix for remote notifications, and the current Kubio release is 2.9.6. At the time of BleepingComputer's report the vendor had not commented publicly or confirmed that the malicious notices were removed.

Affected versions are Kubio AI Page Builder 2.9.5 and older, Colibri Page Builder 1.0.392 and older, Mesmerize Companion 1.6.179 and older, One Page Express Companion 1.6.55 and older, Materialis Companion 1.3.61 and older, SiteLeads 1.3.0 and older, iConvert Email Marketer 1.2.1 and older and iConvert Promoter 1.3.0 and older.

## Why it matters for your business

This attack bypasses a defence many site owners rely on. File integrity monitoring of the plugin alone would not have caught it, Wordfence warned, because nothing in the plugin changed. Any plugin that displays remote content in the admin area without escaping it carries the same kind of risk.

If your site uses any of the eight plugins, check it now:

- Look for administrator accounts you do not recognise, including ones named like "support" or "backup."
- Search for the "WP Object Cache Extension" plugin and for files in `wp-content/mu-plugins/` named `class-wp-query-filter`, `wp-session-handler`, `class-wp-cache` or `wp-core-utils` followed by six hex characters.
- Check access logs for 404 requests to `/wp-admin/x`, which the broken image produces.
- Remove anything malicious, rotate all administrator passwords, end active sessions and update to fixed plugin versions.

Because the hidden account is removed from Wordfence's own admin list, it is worth checking users directly in the database as well as in the dashboard.

Source: [BleepingComputer](https://www.bleepingcomputer.com/news/security/extendthemes-supply-chain-attack-creates-rogue-wordpress-admins/), [The Hacker News](https://thehackernews.com/2026/12/hackers-poison-wordpress-plugin.html)
