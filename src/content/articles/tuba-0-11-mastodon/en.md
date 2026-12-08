---
title: "Tuba 0.11 adds Mastodon quotes and Collections"
description: "The Linux client also gains UnifiedPush and an experimental Android build."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Volunteer repairing a computer at a Linux Day event"
coverCredit: "Photo: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-news, linux, open-source, apps]
date: 2026-08-20 05:15
---

Tuba, the GTK4 and libadwaita client for Mastodon and other fediverse services, has reached version 0.11.0. OMG! Ubuntu called it "the first major update to the social app in a year" when it reported the release on 20 August 2026. The headline features are support for Mastodon's quote posts and Collections, plus a better way to receive notifications on the Linux desktop.

## Quote posts with consent

Mastodon long resisted quote posts because they can be used to pile on other people. Its version is built around consent, and Tuba now supports it fully. Users can quote other posts, decide whether others may quote their own posts, and withdraw permission from people who have already quoted them. OMG! Ubuntu describes the approach as "consent-based" quoting.

## Collections and hashtag lists

Collections are curated lists of accounts that users can share. On instances that support them, Tuba can browse Collections, create and edit your own, and follow individual accounts from them. There is deliberately no "follow all" button. A separate new feature, Hashtag Lists, builds a custom timeline from several hashtags at once.

## Notifications without a background process

On desktops with a UnifiedPush service, Tuba no longer has to keep running in the background to listen for new notifications. The push service holds the connection instead, which saves resources and works more like notifications on a phone.

## Smaller changes

The post composer can now set custom thumbnails for video and audio attachments and, on supported instances, combine attachments with a poll. Profiles show full notes and are easier to edit. There is a keyboard shortcut overview, a font size slider, a rewritten custom emoji picker, more compact spacing in narrow windows and an "Open Folder" button after saving media. Tuba now warns when boosting a post with attachments that lack alt text, lets users hide the Featured and Media profile tabs, and runs on Haiku OS.

## An experimental Android build

The project also offers an early Android build through nightly builds on gtk4android.geopjr.dev, a test of running a GTK4 app on Android. It is not on Google Play or F-Droid, and the release notes themselves say there are "much better options" for Mastodon on Android.

## How to get it

The latest version is on Flathub as dev.geopjr.Tuba. Ubuntu 24.04 LTS and later include Tuba in the archive, but an older release. Version 0.11 is expected in Ubuntu 26.10. The project website also offers other Linux packages and a Windows installer.

Also reported by [newreleases.io](https://newreleases.io/project/codeberg/GeopJr/Tuba/release/v0.11.0).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/tuba-mastodon-quote-support-collections), 20 August 2026
