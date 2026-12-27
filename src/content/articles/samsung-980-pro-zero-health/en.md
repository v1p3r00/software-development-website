---
title: "Samsung 980 PRO shows 0% health after 129 TB of writes, and the known firmware bug may not explain it"
description: "One Reddit user's 1TB drive hit zero at about a fifth of its rated endurance. Its firmware is not the version linked to the 2023 failures."
cover: "/images/library/lib-hw-ssd/cover.webp"
coverAlt: "2.5-inch SATA solid-state drive"
coverCredit: "Photo: PantheraLeo1359531 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Samsung_870_QVO_8TB_SATA_2,5_Zoll_Internes_Solid_State_Drive_(SSD)_(MZ-77Q8T0BW)_20211008_SSD023_corr.png"
tags: [it-news, hardware, ssd, samsung]
date: 2026-12-27 07:29
image: /articles/samsung-980-pro-zero-health/share.jpg
---

A Reddit user has posted a 1TB Samsung 980 PRO that reports 0% health after about 129 TB of writes. Samsung rates the drive for 600 TB, so it reached zero after roughly 21.5% of that figure. Wccftech wrote about the case on December 25, 2026, and suggested that faulty firmware could be the cause.

This is one person's report, backed by a screenshot. Samsung has not commented in the article, and nobody has tested the drive independently.

## What the screenshot shows

The user, who posts as Braynless, received a drive failure warning from Windows and then checked the SSD with the CrystalDiskInfo tool. It showed:

- 129,361 GB written and 99,844 GB read
- 21,924 hours of operation, about two and a half years
- a temperature of 55 °C
- zero media and data integrity errors
- firmware version 4B2QGXA7

The combination is odd. The health figure says that the drive is worn out, yet no errors have been recorded. A commenter also pointed out that the drive still has spare memory cells above the critical limit, so it was not about to lock itself immediately.

## The firmware question

The 980 PRO has a history. In January 2023, Tom's Hardware reported that US computer builder Puget Systems was seeing many failures, mostly in 2TB models. The drives switched to read-only mode, and data could not be recovered after that. Samsung released a fix.

That bug was tied to firmware 3B2QGXA7. The same Tom's Hardware article says drives with 4B2QGXA7 or 5B2QGXA7 are not affected by it. The drive in the new report runs 4B2QGXA7, so on the available information the 2023 bug does not explain this case.

The signs differ too. In 2023 the warning was a growing number of media errors, and here there are none. A different firmware fault, a wrong health reading or real wear all remain possible.

## What the commenters advised

Users on Reddit suggested a full scan and the extended self-test in Samsung's Magician software to get a clearer picture. Some recommended a firmware update. Others warned that an update does not undo existing wear and that heavy activity on a weak drive could push it into read-only mode.

The owner has already backed up the data.

## What it means for you

One case does not show that 980 PRO drives are failing in general. It is still a good reason for a five-minute check. Open Samsung Magician or CrystalDiskInfo and look at the health figure, the number of media errors and the firmware version.

If you see 3B2QGXA7, back up first and then update, because that is the version with the confirmed problem. If the health figure is falling much faster than the amount of written data suggests, copy your files elsewhere before you run any tests. Then contact Samsung or the shop and ask about the warranty.

A health percentage is an estimate made by the drive itself. Drives can fail at 90% and keep working at 0%, so a regular backup protects you better than any number on the screen.

Sources: [Wccftech](https://wccftech.com/samsung-980-pro-1tb-0-percent-health-129tb-buggy-firmware/), [Tom's Hardware](https://www.tomshardware.com/news/samsung-980-pro-ssd-failures-firmware-update)
