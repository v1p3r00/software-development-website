---
title: "Calibre 9.17 converts e-books faster and reads JPEG XL"
description: "Output compression for MOBI, AZW3 and PDB files is quicker."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Volunteer repairing a computer at a Linux Day event"
coverCredit: "Photo: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-news, linux, open-source, apps]
date: 2026-10-23 18:45
---

Calibre 9.17, a new version of the free e-book manager, makes conversions to Kindle and some other formats faster and adds support for JPEG XL images. OMG! Ubuntu reported the release on 23 October 2026. The full list of changes is in the [release notes on GitHub](https://github.com/kovidgoyal/calibre/releases/tag/v9.17.0).

## Faster conversion

Calibre compresses the output when it creates MOBI, AZW3 and PDB files. That compression is now quicker, so converting books to these formats takes less time. MOBI and AZW3 are the formats used by older and current Amazon Kindle readers, so the change helps the many users who load their own books onto a Kindle. The release notes give no exact figures.

## JPEG XL images

Calibre can now read JPEG XL images inside e-books and other documents during conversion. JPEG XL is a newer image format that offers high quality at smaller file sizes and supports features such as HDR. Support for it has been growing across software, and Firefox recently added it as well.

## Smaller improvements

- the app follows the system setting to reduce motion
- the Check Book tool now checks accessibility labels (ARIA references) and updates them when the auto-fix changes an ID
- catalog creation sets "calibre" as the creator and the creation date as the publication date
- news downloads for The Economist, Associated Press and Scientific American were added or improved
- small changes to character selection in calibre's AI-based choose-your-own-adventure feature

## Bug fixes

Version 9.17 fixes regressions in PDF and EPUB 3 conversion that came with 9.16. The Amazon and Google Images metadata sources now use the camoufox browser engine to fetch data. Setting a custom series with the same series number now saves reliably. Full-text search works again in libraries that have no book files, and Kobo cover handling is fixed on older Tolino firmware. Dark mode colours are easier to read.

The built-in content server, which shares a library over the network, also got fixes. Full-text search now only covers the library being viewed, switching libraries shows the right books and the desktop app is notified of conversions done through the server.

## How to install

The recommended way on Linux is the official installer script from the [calibre website](https://calibre-ebook.com/download), which downloads the program and adds a menu entry. Calibre is also available on Flathub and in the Snap Store, but OMG! Ubuntu points out that those are unofficial builds that may differ from the official one. Calibre is developed by Kovid Goyal and gets new releases every few weeks.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/calibre-9-17-faster-conversion), 23 October 2026
