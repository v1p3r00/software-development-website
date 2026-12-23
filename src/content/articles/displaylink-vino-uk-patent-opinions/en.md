---
title: "Vino developer asks UK patent office to assess two DisplayLink patents after Synaptics stays silent"
description: "Mike Lothian filed two requests on December 21, arguing that the ideas in the patents were already known. An opinion usually takes a few months."
cover: "/images/library/lib-hw-monitor/cover.webp"
coverAlt: "Gaming monitor showing a test pattern"
coverCredit: "Photo: Lucasbosch / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:EIZO_Foris_FG2421_VGA_computer_monitor_displaying_test_pattern.png"
tags: [it-news, open-source, linux]
date: 2026-12-23 07:17
image: /articles/displaylink-vino-uk-patent-opinions/share.jpg
---

The developer of Vino, an open source Linux driver for DisplayLink docks, has asked the UK Intellectual Property Office (IPO) for its opinion on two DisplayLink patents. Mike Lothian filed the requests on December 21. According to Phoronix, two weeks had passed without a reply from Synaptics, the owner of DisplayLink, to an earlier appeal to let the project continue.

## How it came to this

Vino appeared earlier in 2026. It was written with the help of AI and reverse engineering, and is meant to make modern DisplayLink hardware work on Linux without closed software. Synaptics objected and claimed that the driver infringes its patents.

Lothian took the disputed parts out of the published code and announced a challenge if Synaptics did not let the full version go ahead. We covered [that stage of the dispute](/articles/vino-displaylink-driver-synaptics/) at the beginning of December.

## The two patents

Both patents belong to DisplayLink (UK) Limited and were filed in the autumn of 2010.

- **GB2485613, "Display control device":** it covers storing compressed image data and decompressing it each time the screen is refreshed. Lothian argues that this was already known, including from DisplayLink's own earlier work. The IPO is asked whether the patent is new and involves an inventive step.
- **GB2484736, "Image generation":** it covers sending image tiles, compressed with a simple method called the Haar transform, as positioned groups. Lothian considers this an obvious combination of things that had already been published. Here the question is only about the inventive step.

The filings refer to older patents and technical publications, among them a 1998 paper on the remote desktop system VNC and a data book for the AMD Geode GX1 processor. They ask only whether the patents are valid. Whether Vino infringes them is not part of the request.

## What an opinion can do

Lothian filed without a lawyer and paid £250 for each request. An opinion is an examiner's view and is not legally binding, but it is cheaper and quicker than going to court. It can still have consequences. If the examiner finds that a patent is not new or is obvious, the IPO can start to revoke it. The owner may first respond or amend the patent.

## What comes next

The IPO will notify DisplayLink, which normally has about four weeks to comment. Lothian then has about two weeks to answer. According to the project's website, an opinion typically follows within a few months.

Lothian is also asking the public for relevant material published before October 2010. The filed documents are available on the project's website, with personal details removed.

The account of the filings comes from Lothian's side. Neither source contains a statement from Synaptics about the new requests.

## What it means for you

If you use a DisplayLink dock on Linux, nothing changes for now. The published version of Vino still lacks the disputed code, and the official DisplayLink software remains the supported route.

If you are buying a new dock for a Linux computer, check how it drives the screens. Docks that pass the picture through USB-C DisplayPort Alt Mode or Thunderbolt generally do not need a DisplayLink driver. For open source developers, the case is worth following because it shows what it costs to question a patent in the United Kingdom without going to court.

Sources: [Phoronix](https://www.phoronix.com/news/DisplayLink-Vino-UK-IPO-Opinion), [Vino project](https://vino.fireburn.co.uk/filings.html)
