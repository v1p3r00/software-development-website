---
title: "AMD tells Windows 10 users to roll back Adrenalin 26.6.2"
description: "The driver fails to load and shows a warning in Device Manager."
cover: "/images/library/lib-hw-laptop/cover.webp"
coverAlt: "Backlit laptop keyboard"
coverCredit: "Photo: Gre123gr / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Backlit_Laptop_Keyboard.jpg"
tags: [it-news, hardware, graphics]
date: 2026-06-23 18:45
---

AMD has advised Windows 10 users to roll back to an older graphics driver after its Adrenalin Edition 26.6.2 release left some systems without a working driver. Wccftech reported on 23 June 2026 that affected PCs show a yellow warning sign in Device Manager and the AMD Software app refuses to start.

## What users see

On affected machines, the graphics device is flagged with a yellow exclamation mark in Windows Device Manager. When users try to open the AMD Software control panel, a dialog titled "AMD Software: Adrenalin Edition Warning" says that the "current AMD software version is not compatible with the installed AMD graphics driver."

According to Wccftech, the reports come from Windows 10 only, with no similar cases on Windows 11. Some of the reports involve Radeon RX 9000 series cards, AMD's current generation.

## AMD's response

AMD has confirmed the problem and published a support FAQ, PA-622, on its website. The company says its engineers are investigating. It has not given a date for a fix. Wccftech expects it to arrive as a re-release of the driver or a patch.

Until then, AMD's advice is to roll back to Adrenalin Edition 26.6.1. The usual way is to uninstall the current driver, ideally with AMD's cleanup utility, and install the previous package from AMD's driver archive.

## A trade-off for RX 7000 owners

The rollback has a cost for some players. Version 26.6.2 added support for FSR 4.1, AMD's machine-learning upscaler, on Radeon RX 7000 cards based on the RDNA 3 architecture. Going back to 26.6.1 removes that support. Wccftech suggests that RX 7000 owners who want the newer upscaling in the meantime can use a third-party tool such as OptiScaler.

## Windows 10 after end of support

The bug lands at a time when many gamers still use Windows 10. Microsoft ended support for it in October 2025, but the system remains common on gaming PCs, and hardware makers continue to ship drivers for it. Problems that only appear on Windows 10 may become more frequent as driver testing shifts toward Windows 11.

AMD's [support article](https://www.amd.com/en/resources/support-articles/faqs/PA-622.html) has the latest status.

Source: [Wccftech](https://wccftech.com/amd-tells-windows-10-owners-to-roll-back-their-drivers-as-adrenalin-26-6-2-triggers-a-yellow-bang-error/), 23 June 2026
