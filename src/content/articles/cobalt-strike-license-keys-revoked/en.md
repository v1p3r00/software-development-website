---
title: "Fortra revokes every Cobalt Strike licence key after an AI-driven security incident"
description: "Fortra is reissuing licences for Cobalt Strike 4.13.1 after an AI-driven cybersecurity event. It says customer data and download packages likely were not affected."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Set of rake lock picks"
coverCredit: "Photo: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-news, security]
date: 2026-12-10 07:41
---

Fortra has revoked all current licence keys for Cobalt Strike, its commercial penetration testing and red team tool, after what it calls "an AI-driven cybersecurity event." The company is issuing new licences to every customer together with a new release, Cobalt Strike 4.13.1, which accepts only the new keys. Fortra published the update on Monday, 7 December, according to The Hacker News, after taking the product's download server offline as a precaution the week before.

## What Fortra has said

Details of the incident remain scarce. In a post on the Cobalt Strike blog, Fortra says it "recently identified an AI-driven cybersecurity event" and that the investigation is still under way. It has not said how the attacker got in, what systems were reached or what role AI played.

The company's current assessment is that Cobalt Strike customer information and the software download packages were not affected, though it notes that this view may change as the investigation continues. Besides the Cobalt Strike download server, Fortra temporarily disabled externally facing services for several other products as a precaution, including Brand Protection, Suspicious Email Analysis and Cloud Email Protection, The Hacker News reported.

## New version, new keys

Version 4.13.1 is functionally the same as 4.13. The only change is in licensing: it rejects any 4.13 licence and works only with a new 4.13.1 key. Fortra asks customers to migrate "at your earliest convenience" and says its Customer Operations team has started sending out the new files. "Our goal is that all customers have received their new 4.13.1 license keys by the end of this week," the company said.

Teams in the middle of an engagement get some leeway. According to Fortra, existing 4.13 installations keep working until the 4.13 licence expires, so ongoing tests do not have to stop immediately. The download service has been unavailable for "a number of days," and the company says it is working to restore it as soon as possible.

Revoking every key is a blunt step, and Fortra has not explained its reasoning. In general, if licence material had leaked, valid keys could let unauthorised people download or run genuine copies of the tool. By pairing a new version with new keys, Fortra makes any old licence useless for the current release, whether or not it was exposed.

## Why Cobalt Strike matters

Cobalt Strike is widely used by security teams to simulate real attackers. For years, cracked and leaked copies have also been a favourite tool of ransomware gangs and other criminal groups. Fortra has worked with Microsoft and law enforcement on takedowns of illegal copies, and the company has said malicious use of the tool fell by 80% after that crackdown, The Record reported. Any leak of licence data or software would risk undoing part of that progress, which explains the cautious response.

The incident also fits a broader trend. The Hacker News cited GreyNoise data showing about 2,238 attacks against its honeypots over the past 90 days from AI offensive frameworks such as ARTEX and CyberStrikeAI, coming from 207 IP addresses and targeting products from SonicWall, Cisco, Juniper, Check Point and Palo Alto Networks.

## Why it matters for your business

If your company or a security provider you work with uses Cobalt Strike, check that you have received the new 4.13.1 licence and plan the upgrade before current 4.13 licences expire. Confirm that downloads come only from Fortra's official service once it is back online.

For everyone else, the episode is a reminder that security vendors are targets too. Ask suppliers of security tools how they protect licence systems and build infrastructure, and watch for Fortra's final findings, which should show whether the AI angle changed how the attack was carried out.

Source: [The Hacker News](https://thehackernews.com/2026/12/fortra-revokes-all-current-cobalt.html), [Cobalt Strike blog](https://www.cobaltstrike.com/blog/cobalt-strike-4131-and-license-reissuance), [The Record](https://therecord.media/malicious-cobalt-strike-use-down)
