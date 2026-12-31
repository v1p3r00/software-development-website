---
title: "Critical Livewire flaw lets attackers run code on Laravel sites without logging in"
description: "Versions 4.3.2 to 4.4.13 are affected if a page uses Livewire pagination. The fix is 4.4.14, and there is no workaround."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Split ergonomic keyboard used for programming"
coverCredit: "Photo: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-news, programming, php]
date: 2026-12-31 07:33
image: /articles/livewire-critical-php-flaw/share.jpg
---

A critical flaw in Livewire, a popular toolkit for building interactive pages in the PHP framework Laravel, can let an attacker without an account run their own code on the server. The project published its security advisory on December 29, 2026 and fixed the problem in version 4.4.14. Every release from 4.3.2 to 4.4.13 is affected.

"There is no workaround other than upgrading," the advisory says.

## Who is affected

An application is at risk if two things are true. It runs one of the affected versions, and an attacker can reach at least one Livewire component that uses `WithPagination`. That is the part that splits long lists into pages, so it is common in product lists, search results, blogs and admin tables.

No unusual settings are needed, and sites in production mode are vulnerable too. A login page does not help if anyone can register, because components behind open registration count as reachable.

Livewire 3.x and versions 4.0.0 to 4.3.1 are not affected.

## What an attacker can do

Livewire signs the data it sends to the browser, so that it can later recognize it as its own. According to the advisory, an attacker could get the server to sign crafted data, which Livewire then trusted when a component was updated. This made it possible to create objects from classes the attacker chose.

Using only classes that come with Laravel, the attacker could then:

- read the configuration, including the `APP_KEY`
- read records from the database
- run any PHP code on the server

`APP_KEY` is the secret with which a Laravel application encrypts and signs data. Whoever has it may be able to abuse the application even after the original hole is closed.

The advisory rates the flaw critical. It had no CVE number when it was published, so scanners that look only for CVE numbers may miss it. The identifier to search for is GHSA-cj62-77f8-5j8p. Livewire credits two researchers, known as kryzi and vicevirus, with reporting it. The Hacker News notes that the project does not mention any attacks in the wild.

## Why it matters for your business

Many company websites, webshops and internal systems are built on Laravel, and their owners may not know that Livewire is inside. If you did not build the site yourself, send this article to your developer and ask for the installed version.

For developers, the steps are:

- **Check the version.** Run `composer show livewire/livewire` in every project, including test sites and old customer projects.
- **Update to 4.4.14 or later** and deploy the change to the live server. Updating only the developer's own computer does not protect the site.
- **Look for traces.** Check the server logs and recently changed files for anything unusual.
- **Replace secrets if you suspect an attack.** The project advises rotating the `APP_KEY` and the other credentials in the configuration, such as database, email and payment keys.

Plan the `APP_KEY` change. It signs users out, and data encrypted with the old key needs to be handled first.

Source: [Livewire security advisory](https://github.com/livewire/livewire/security/advisories/GHSA-cj62-77f8-5j8p), [The Hacker News](https://thehackernews.com/2026/12/laravel-livewire-patches-critical-flaw.html)
