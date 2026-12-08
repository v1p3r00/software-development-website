---
title: "Valve switches off Portal 2 co-op matchmaking amid Source engine exploit fears"
description: "A Steam patch labelled \"security fixes and improvements\" removed Portal 2's random partner search. Players fear a remote code execution flaw in old Source games."
cover: "/images/library/lib-gaming-pc-2/cover.webp"
coverAlt: "Gaming PC with lit components behind a glass side panel"
coverCredit: "Photo: PantheraLeo1359531 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming-PC_20240426_HOF2496-HDR_RAW-Export.png"
tags: [it-news, gaming, security, valve]
date: 2026-12-08 07:22
---

Valve has disabled "Find a Partner Online", the random co-op matchmaking in Portal 2, with a Steam update pushed in the early hours of December 7. The patch note says only "Security fixes and improvements." The change comes as players warn about a possible remote code execution flaw in older Source engine games, GamesRadar, VGTimes and Press Continue reported.

## What changed

According to Press Continue, the update went live at 1:52 AM Eastern time on December 7, which was late on December 6 in Valve's home time zone. Find a Partner Online used to pair players with random strangers for the game's two-player campaign. VGTimes notes that without a friend to invite, players now cannot enter the co-op campaign at all.

Valve has not explained the removal. GamesRadar says the company has not confirmed that the update is related to security concerns, though the timing is "certainly suggestive." VGTimes adds that Valve did not answer press questions.

## The exploit fears

Community moderators on Discord and posters on the Portal subreddit told players to avoid online matchmaking. They claim hackers found a remote code execution (RCE) flaw in Source 1 engine games that could be used to install malware. None of the outlets could confirm that this is happening.

Press Continue dug into the technical claims. A GitHub issue opened on December 6 describes a bug in the old CELT voice codec: a malicious community server can send an invalid version number and crash an unpatched client. The issue itself says this alone "will only cause a crash." Turning it into code execution would require chaining other bugs to bypass ASLR, and no such chain has been shown. The author of the proof of concept later withdrew the "RCE" label and called it "a remote crash with the potential for RCE if ASLR is bypassed."

A viral warning on the Steam forums claimed RCE "for all Source 1 games", but Press Continue found no public code execution demo or confirmed compromise. It also cites a GameByte report that moderators know of "at least one player" infected through Portal 2 matchmaking on an older build, a claim that is not confirmed.

## Leaked source code in the background

The scare follows a series of leaks. According to VGTimes, the full Portal 2 source code surfaced in late November, including references to the cancelled Half-Life 2: Episode Three, and Left 4 Dead 2 code leaked on December 5. Press Continue notes that no link between the leaks and the reported vulnerabilities has been established.

Valve had already patched other Source games before the warnings spread. Left 4 Dead and Left 4 Dead 2 got "Fixed several remote crashes and exploits" on November 24, and Team Fortress 2 received "Security and stability improvements" on November 23. Players also name Counter-Strike: Global Offensive as potentially exposed, but matchmaking in those games has not been disabled.

## Who is affected

The problem appears limited to the Steam version. GamesRadar says there is no known reason the Switch release in Portal: Companion Collection would be vulnerable, and the PS3 and Xbox 360 versions never had this kind of matchmaking. Players have criticised Valve for using a "sledgehammer" instead of a "scalpel", according to VGTimes, and worry the feature will not come back.

## Why it matters for your business

Old multiplayer games often run on code that has not been touched for a decade, and leaked source code makes it easier to find bugs in it. Company laptops and shared gaming PCs with legacy Steam titles installed are a small but real attack surface. Until Valve says more, the safe move is to keep games updated and avoid joining unknown community servers in Source 1 titles.

## What it means for you

You can still play Portal 2 co-op by inviting a friend. If you rely on random partners, that option is gone for now, and Valve has not said whether or when it returns.

Source: [GamesRadar](https://www.gamesradar.com/games/platformer/valve-disables-portal-2-co-op-matchmaking-amid-source-engine-hacking-scare/), [VGTimes](https://vgtimes.com/gaming-news/177111-portal-2-disables-random-co-op-matchmaking-amid-exploit-warnings.html), [Press Continue](https://www.press-continue.com/news/portal-2-patch-coop-matchmaking-off-source-exploit-warning/)
