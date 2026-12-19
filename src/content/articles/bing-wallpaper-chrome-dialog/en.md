---
title: "Microsoft's Bing Wallpaper app caught forcing Chrome into accessibility mode and covering its search reset dialog"
description: "A Chromium bug report says Bing Wallpaper 1.1.476.0 kept Chrome in accessibility mode and overlaid its 'Change back to Google' prompt. Microsoft disabled it server-side."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Program code on a computer monitor"
coverCredit: "Photo: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-news, microsoft, chrome, browsers]
date: 2026-12-19 07:23
image: /articles/bing-wallpaper-chrome-dialog/share.jpg
---

Microsoft's Bing Wallpaper app for Windows was found interfering with Google Chrome in two ways: it pushed the browser into a full accessibility mode that slowed it down, and it drew its own overlay on top of Chrome's prompt asking users whether they wanted to switch their search engine back to Google. A Google employee documented the behavior in a Chromium bug report filed on December 16, 2026. By the next day the behavior had stopped, apparently through a server-side change on Microsoft's side, The Register reported on December 18.

## What the bug report found

The report concerns Microsoft Bing Wallpaper version 1.1.476.0 running on Windows 11 24H2 and later. Bing Wallpaper is a small Microsoft app that sets the daily Bing image as the desktop background.

According to the report, as described by The Register, the app polls Chrome through Windows UI Automation (UIA), the framework that screen readers and other assistive tools use to read what is on screen. Event traces showed the app walking through about 540 of Chrome's interface and web content elements shortly after startup, without any input from the user.

Chrome switches on its full web accessibility support when it detects such activity, so that assistive software can read pages. Because of a separate Chrome bug, it does not switch that mode off again once the activity stops. The result was that Chrome stayed in full accessibility mode for the rest of the session. The reporter measured a performance hit of 20 to 25 percent and about 15 percent more memory use.

## The search dialog overlay

The second issue concerned Chrome's search engine prompt. When Chrome detects that its default search engine has been changed, it can show a "Change back to Google Search?" dialog. According to the bug report, when that dialog appeared, Bing Wallpaper drew a topmost overlay card and a dimming layer over the screen, telling the user to click "Keep it", the button that keeps Bing as the default.

It is not the first time Microsoft has been caught using pop-ups to steer Chrome users toward Bing. The Register reported on similar prompts in Windows back in 2024.

## A quiet fix

On December 17 at 1:21pm Pacific time, the Google employee added a comment to the bug: in a retest, the app no longer enabled UIA accessibility while idle or when the dialog appeared, and the overlay no longer showed up. The comment noted that the app's binaries were unchanged, which suggests Microsoft turned the behavior off with a server-side flag. The bug was marked as fixed.

The Register said it asked Microsoft for comment and had not received a reply, and that the behavior appeared to be disabled while its story was being written. Google has not commented publicly beyond the bug tracker.

## What comes next

Because the change was made on the server, Microsoft could in principle switch the behavior back on without shipping a new version. The separate Chrome bug that keeps accessibility mode active after UIA activity ends is still tracked on its own, and a fix there would limit the performance impact of any app that probes Chrome in this way.

## Why it matters for your business

For IT administrators, the episode is a reminder that small consumer utilities can affect browser performance and user choices on managed PCs. A 20 to 25 percent slowdown across a fleet adds up. Organizations that do not need Bing Wallpaper can block or remove it through their device management tools. Companies that set a standard search engine by policy should also check that third-party apps are not nudging staff to change it.

Source: [The Register](https://www.theregister.com/personal-tech/2026/12/18/bing-wallpaper-caught-interfering-with-chrome-default-search-dialog/5317556), [Chromium issue tracker](https://issues.chromium.org/issues/597869459)
