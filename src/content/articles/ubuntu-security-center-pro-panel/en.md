---
title: "Ubuntu Security Center adds Ubuntu Pro settings"
description: "A new panel in 26.04 enables Pro and manages enrolled systems."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Slim laptop running the Linux Mint desktop"
coverCredit: "Photo: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-news, linux, distros, security]
date: 2026-03-25 18:45
---

Ubuntu's Security Center app has gained a panel for Ubuntu Pro, Canonical's optional extended security coverage. OMG! Ubuntu reported the addition on 25 March 2026. The change matters because Ubuntu 26.04 LTS, due in April, will no longer ship the Software & Updates tool that used to handle Ubuntu Pro in the graphical interface.

## Why a new place was needed

Until now, users enrolled in and managed Ubuntu Pro either through Software & Updates or from the command line. With Software & Updates dropped from the default 26.04 install, the desktop needed another graphical way to turn Pro on. Security Center, which first appeared in Ubuntu 24.10, is the natural home for it.

Because Security Center is delivered as a snap, the new panel shows up on all supported Ubuntu versions, not only on 26.04.

## Not working yet

At the time of the report, the panel was not functional. On 26.04 development builds it said Ubuntu Pro "is not available for this Ubuntu version" because it "requires an LTS release". On Ubuntu 24.04 LTS, OMG! Ubuntu's Joey Sneddon enabled Ubuntu Pro from the command line, but Security Center did not detect it. The site expects the feature to work once Ubuntu 26.04 is released.

## What Ubuntu Pro offers

Ubuntu Pro extends security maintenance well beyond the standard five years of an LTS release and covers a much larger set of packages, including the community maintained universe repository. It also includes Livepatch, which applies kernel security fixes without a reboot. Pro is free for personal use on up to five machines, and paid for business use.

## More security settings in one app

Sneddon also welcomed plans to give Security Center graphical access to disk encryption settings, building on the expanded encryption support added in Ubuntu 25.10. Together with the Pro panel, this moves security related settings into one app instead of spreading them across tools and the terminal.

## Why it matters

Ubuntu Pro is one of Canonical's main ways of keeping LTS systems secure over many years, and a clear graphical switch makes it easier for home users to take up the free tier. Moving it into Security Center also fits the 26.04 cleanup, in which older tools are being retired from the default install.

Source: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/ubuntu-security-center-ubuntu-pro), 25 March 2026
