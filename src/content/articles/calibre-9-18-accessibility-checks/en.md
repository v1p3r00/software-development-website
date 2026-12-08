---
title: "Calibre 9.18 checks e-books for missing image descriptions"
description: "The editor now flags images without alt text and skipped heading levels. New sources for free books were added too."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, open-source, apps]
date: 2026-11-08 03:15
---

Calibre, the free and open-source e-book manager, has released version 9.18 with tools for checking and fixing accessibility problems in e-books and three new sources of free books and academic journals. Joey Sneddon covered the update for OMG! Ubuntu on 8 November 2026.

## Accessibility tools

Under Tools, Accessibility, calibre's book editor can now set the language of books and individual HTML files, edit image descriptions, including those for inline SVG graphics, and modify EPUB accessibility metadata. The Check Book function now also flags accessibility problems such as images without descriptions, skipped heading levels and elements that have an epub:type but no matching ARIA role. Many of these can be fixed automatically.

This matters because the European Accessibility Act, which has applied since June 2025, requires e-books sold in the EU to meet accessibility rules. Small publishers and self-publishers who use calibre to produce EPUB files now have free tools to check their work.

## New sources

Calibre's Get Books feature gains three sources: Standard Ebooks, which publishes carefully formatted public-domain books, the Directory of Open Access Books (DOAB) and the Directory of Open Access Journals (DOAJ), both of which list free academic publications.

## Content server and other changes

The built-in content server, which lets users read their library from other devices, adds reading-position sync with the KOReader e-reader app, OPDS 2.0 catalogue feeds, streaming of CBZ comics with right-to-left reading for manga and full-text search inside books. The viewer can limit searches to the current chapter, the library gets new date filters, voice model downloads can resume after interruption and the calibredb command line tool gets commands for notes and annotations.

Fixes cover PDF page-number detection and large images, TXT and RTF conversion, errors with damaged EPUB files, a crash with very small PDFs and the sorting of merged highlights. News download recipes for The Times, The Sunday Times, the Financial Times, The Boston Globe and Hacker News were updated.

## How to install

On Linux, calibre's developers recommend their own command-line installer script, which downloads the binary, installs it and creates a desktop shortcut. Flathub and Snap packages exist, but the article notes that neither is official, so bugs in those builds should go to their maintainers.

Also reported by [calibre](https://calibre-ebook.com/download).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/calibre-update-new-sources), 8 November 2026
