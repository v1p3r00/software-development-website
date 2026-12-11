---
title: "LVFS now ships more than three million Linux firmware updates a month, Richard Hughes says in year-end recap"
description: "The Linux Vendor Firmware Service and fwupd keep growing, with more hardware vendors and sponsors on board, new defences against AI bot traffic and plans to add staff."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop screen with a terminal window running a Linux system update"
coverCredit: "Photo: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-news, linux]
date: 2026-12-11 07:00
image: /articles/lvfs-three-million-updates-a-month/share.jpg
---

The Linux Vendor Firmware Service (LVFS) and its client tool fwupd now deliver more than three million firmware updates per month to Linux users, according to Richard Hughes, the Red Hat engineer who leads both projects. Hughes gave the figure in a year-end post on the LVFS announcement mailing list, which Phoronix reported on Wednesday, 9 December.

LVFS is the service that lets hardware makers publish firmware for laptops, docks, SSDs, peripherals and other devices so that Linux users can install it through fwupd, usually from their desktop software centre or the command line, instead of booting Windows or a vendor tool. Hughes' blog has charted the project's growth over the years, with posts marking 20 million downloads in 2020 and, later, 100 million firmware updates supplied in total. Three million a month is the current rate.

## More vendors, more sponsors

According to Phoronix, the recap notes that many hardware vendors have long been slow or reluctant to support firmware updates on Linux, but that more independent hardware vendors are now starting to publish updates through fwupd and LVFS. The mailing list post also says that more vendors are sponsoring the service and that the project plans to add people to work on it.

The sponsorship push follows a sustainability plan Hughes published in August 2025, which set out how vendors that rely on LVFS should contribute to its costs. Several large names have joined since. In May 2026 Hughes announced that HP had "agreed to be premier sponsor for the Linux Vendor Firmware Service (LVFS)," joining existing supporters he listed as Lenovo, Dell, Framework, OSFF, the Linux Foundation and Red Hat. In August, NVIDIA also became a premier sponsor.

The sustainability plan also contains a milestone for this month: from December 2026, LVFS intends to limit the number of authenticated automated robot uploads for vendors below the Startup Sponsorship level.

## Bots and AI-assisted attacks

Like many open source infrastructure projects, LVFS has had to deal with heavy traffic from AI and LLM crawlers. Phoronix reports that the service recently made changes to cope with bots that were overloading its infrastructure. The recap also says the project is preparing for AI-assisted and agentic hacking attempts, though the Phoronix summary gives no details of the measures.

Security is central for a service like this, because firmware runs below the operating system and a compromised update channel would be a serious problem. AI is also being used on the defensive side: Phoronix reported earlier that fwupd 2.0.21 brought fixes for more than 250 potential security issues found with the help of AI tools.

The Phoronix article does not list device counts, funding amounts or the number of participating vendors, and the full recap is on the LVFS announce mailing list.

## Why it matters for your business

If your company runs Linux laptops or workstations, LVFS is how BIOS, Thunderbolt dock, SSD and peripheral firmware reaches those machines without manual work. Growth in vendor participation means fewer devices that need Windows-only tools for security fixes. When you buy hardware for Linux fleets, it is worth checking whether the vendor publishes firmware on LVFS. If you are a hardware maker that relies on the service, the sustainability rules taking effect this month mean that heavy automated use now comes with an expectation of sponsorship.

Source: [Phoronix](https://www.phoronix.com/news/LVFS-EOY2026), [Richard Hughes' blog](https://blogs.gnome.org/hughsie/)
