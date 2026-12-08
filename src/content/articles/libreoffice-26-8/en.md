---
title: "LibreOffice 26.8 balances justified text across lines"
description: "Writer's new Paragraph Composer evens out spacing over several lines at once."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Desktop PC running Ubuntu Linux"
coverCredit: "Photo: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-news, linux, open-source, apps]
date: 2026-08-26 19:15
---

The Document Foundation has released LibreOffice 26.8. The biggest change in Writer is a new Paragraph Composer that balances the spacing of justified text across several lines at once. The release also adds variable font support, calculated fields in Calc pivot tables and mixed page sizes in Impress and Draw. OMG! Ubuntu reported the release on 26 August 2026.

## Better justified text

When text is justified, the spaces between words are stretched so every line fills the width. Until now, Writer did this one line at a time, which could leave some lines with very wide gaps. The new Paragraph Composer looks at several lines together and spreads the spacing more evenly, an approach known from professional layout software. The result should be more even, easier-to-read paragraphs.

Writer also gains native support for variable OpenType fonts, including adjustable axes such as letter contrast. Baseline grid alignment now works for text in frames, paragraph direction is detected when a file is opened or text is pasted, and large documents with images open faster. A draft view hides headers, footers and margins.

## Calc

Pivot tables gain calculated fields. Cell styles can use relative font sizes, and a new Shuffle command randomises the cells in a range. Right-to-left text typed into an empty cell sets the text direction automatically. LibreOffice also stops damaging some newer Excel chart types when a file is edited, although it still cannot display those charts itself.

## Impress, Draw and more

Impress and Draw now allow several page sizes in one document, and slides in Impress can be grouped by name. Many bundled templates come in both 16:9 and 4:3 versions. The Quick Find sidebar also searches comments, new documents default to start alignment instead of left alignment, Safe Mode is renamed Troubleshoot Mode, and paper sizes from A0 to B3 have been added. Python scripts can now be written and edited inside the suite. The Gentium Basic fonts are no longer bundled.

The Document Foundation has deliberately left out generative AI features and says LibreOffice needs no network access to work.

## How to get it

LibreOffice 26.8 is available from libreoffice.org for Windows, macOS and Linux, including a DEB package for Ubuntu. Automatic updates are available through the Snap, Flathub and the LibreOffice Fresh PPA. Ubuntu does not bring new LibreOffice versions to older LTS releases, but 26.8 will ship in Ubuntu 26.10 in October.

## Why it matters

LibreOffice is the main free alternative to Microsoft Office and the default office suite on most Linux distributions. Better typography and Excel compatibility address two of its most common criticisms.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/libreoffice-268-released), 26 August 2026
