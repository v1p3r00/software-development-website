---
title: "GIMP works on a successor to the XCF file format"
description: "The binary format, in use since 1997, has growing limits."
cover: "/images/library/lib-creative-drawing-tablet-2/cover.webp"
coverAlt: "Graphics tablet with its pen"
coverCredit: "Photo: Joe Ravi / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Wacom_Intuos4_Pen_Tablet.jpg"
tags: [it-news, creative-tools, open-source, graphics]
date: 2026-08-21 00:15
---

The GIMP team is developing a new project file format to succeed XCF, the binary format the free image editor has used since 1997. The plan was announced in the project's August 2026 development update on 16 August, and OMG! Ubuntu reported it on 20 August.

## Why XCF has to change

XCF stores everything a GIMP project needs: layers, masks, channels, paths and settings. For almost three decades it has done that well enough, and its longevity is impressive. A Google logo saved as XCF in 1998 still opens in current GIMP. But the developers say they keep running into "more and more limitations" with the binary structure. Very large or complex projects are hard to handle, and the features planned for GIMP 3.6, multi-page documents and animation, would push the old format further than it was designed to go.

## Zipped XML

According to the update, the new format will use a "zipped XML" structure. That is the same basic approach used by OpenDocument files in LibreOffice and by many other applications: a compressed archive holding an XML description of the document alongside its image data. One practical benefit is that GIMP will only need to write the parts of a file that changed. Saving should become faster, which in turn makes automatic saving more realistic for large images.

Details are still open. OMG! Ubuntu notes that it is "too soon to know exact technical details or what the file extension will be". The GIMP team has not given a release version or date for the format.

## What happens to existing files

XCF is not going away. GIMP will keep loading XCF files in all future versions, so old projects stay usable. Once the new format is finished, projects that use the newest features will be saved in it by default. GIMP already reads and writes other layered formats such as Photoshop PSD and OpenRaster (ORA), which remain options for exchanging work with other programs.

## The rest of the update

The same development update lists other work headed for the next major version. A new contributor added spectral blending to the MyPaint brush tool, so colours mix more like real paint. Filters can now be applied non-destructively to layer masks, and the Gradient tool gained an editable non-destructive mode. PSD import now handles more text and adjustment layers, GIMP is moving to each platform's native file chooser, and 78 cursor icons were redrawn as SVG. The next stable release, GIMP 3.2.6, is planned for the coming weeks, but it will be a bug-fix release without most of these features.

Also reported by [GIMP](https://www.gimp.org/news/2026/08/16/dev-update-august-2026/).

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/gimp-new-project-file-format), 20 August 2026
