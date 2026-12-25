---
title: "Microsoft warns of unpatched SMB signing flaw in Windows 11 and Windows Server"
description: "CVE-2026-126983 lets an attacker who intercepts SMB traffic forge signed messages. There is no Windows patch yet, but Microsoft lists three temporary workarounds."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Network switches with patch cables"
coverCredit: "Photo: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-news, security, microsoft]
date: 2026-12-25 07:47
image: /articles/windows-smb-signing-flaw-unpatched/share.jpg
---

Microsoft has warned of a flaw in Windows file sharing that breaks the protection offered by SMB signing, and it has no patch yet. The bug, tracked as CVE-2026-126983 and rated 7.4 on the CVSS scale, affects Windows 11 versions 23H2 to 26H2 as well as Windows Server 2022 and 2025, The Hacker News reported on 24 December 2026. Microsoft's advisory ADV260003 lists three workarounds for the meantime.

## What goes wrong

SMB signing is meant to guarantee that nobody changes files or commands on their way between a client and a server. The flaw concerns signing with the AES-GMAC algorithm, which needs a unique one-time value, a nonce, for every message.

Windows derives that value from the SMB message ID. When a session is extended with another connection through SMB Multichannel, the message IDs start again but the signing key stays the same. The same nonce is then used twice with the same key, and an eavesdropper can recover enough key material to forge signatures for the rest of the session.

An attacker has to be able to intercept the traffic but does not need an account on the server. They could read, change or delete any file the signed-in user can reach. Microsoft rates exploitation as less likely, and no attacks have been reported, although the flaw is public.

## Three temporary fixes

- **Require SMB encryption.** Traffic under enforced encryption is protected against forgery. Both sides need SMB 3.0 or later, so older clients lose access to encrypted shares.
- **Remove AES-GMAC from the signing algorithms.** Connections then use AES-CMAC. This needs a restart and slows large transfers.
- **Turn off SMB Multichannel.** This reduces performance on machines with several network adapters.

Systems that run SMB over RDMA need special care. Only encryption is supported there. A second, separate bug can crash Windows with stop error 0x27 if such a machine uses a signing algorithm other than AES-GMAC, and Microsoft plans a separate fix for it.

If none of the options is possible, TCP port 445 should be limited to trusted network segments. That makes interception harder without removing the flaw.

## Samba is already patched

The problem lies in the SMB 3.1.1 protocol itself, according to the Samba project, which makes the open-source file server for Linux and storage appliances. It says "other implementations, including Windows, are affected as well." Samba disclosed the flaw on 10 December and fixed it in versions 4.25.3, 4.24.10 and 4.23.14 by removing AES-GMAC. All releases from 4.15.0 up to those versions are affected. Updating Samba does not protect Windows machines.

## What comes next

"Microsoft is developing a security update," the company says, without giving a date. After installing it, administrators should review whether the temporary changes are still needed.

## Why it matters for your business

Start with an inventory, as Microsoft recommends: find the systems that use AES-GMAC signing and, separately, those that use SMB over RDMA. For most file servers with modern clients, required encryption is the option to test first. Check your NAS devices too, because many storage appliances run Samba and get their fixes from the manufacturer.

Source: [The Hacker News](https://thehackernews.com/2026/12/microsoft-warns-of-unpatched-smb-flaw.html)
