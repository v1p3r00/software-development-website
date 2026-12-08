---
title: "WireGuard developer can't ship Windows updates after Microsoft locks the account"
description: "He says the lock came without notice."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Set of rake lock picks"
coverCredit: "Photo: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-news, security, open-source, windows]
date: 2026-04-09 01:15
---

Jason Donenfeld, the creator of the open source WireGuard VPN, cannot ship updates for WireGuard on Windows after Microsoft locked the developer account used to sign its drivers. TechCrunch reported the problem on 8 April 2026.

## A blocked update

WireGuard is a widely used VPN protocol, and it underpins commercial services such as Mullvad, Proton VPN and Tailscale. On Windows, the WireGuard client relies on a kernel driver, and drivers have to be signed through Microsoft's Windows Hardware Program before Windows will load them.

According to Donenfeld, the locked account means no new drivers can be signed and no WireGuard for Windows updates can be released. An update planned for Wednesday, 8 April, had to be halted.

## Verification without effect

A Microsoft page cited by TechCrunch says that a verification process for partners who had not completed it since April 2024 has "now concluded," and that accounts that did not upload the required documents were "suspended." Donenfeld says the identity check was completed and that the third-party verification service reported the account as "verified," yet access remained suspended.

"Microsoft never sent me any notification at all about this," Donenfeld said.

Microsoft's executive support team confirmed that it had received an appeal but said a review could take up to 60 days. Late on Wednesday, Donenfeld said contact with Microsoft had resumed and that a solution might come soon. Microsoft did not immediately comment to TechCrunch.

## Not the only one

WireGuard is not an isolated case. Mounir Idrassi, the developer of the VeraCrypt disk encryption software, was also locked out of a Microsoft developer account. Idrassi warned that this could prevent a timely update before a certificate authority expires, which could leave some VeraCrypt users unable to boot. The VPN provider Windscribe said its Partner Center account had also been locked, despite eight years of verification.

## Why it matters

Windows only loads kernel drivers that Microsoft has signed, which gives Microsoft control over which security and networking software can ship updates. When an automated verification process locks out small open source projects without notice, users of widely deployed tools can be left without fixes. A 60-day review period is a long time for security software.

Also reported by: [TechCrunch on VeraCrypt](https://techcrunch.com/2026/04/08/veracrypt-encryption-software-windows-microsoft-lock-boot-issues/)

Source: [TechCrunch](https://techcrunch.com/2026/04/08/wireguard-vpn-developer-cant-ship-software-updates-after-microsoft-locks-account/), 8 April 2026
