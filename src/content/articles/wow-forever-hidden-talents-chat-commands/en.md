---
title: "Removed WoW: Forever talents still work through chat commands"
description: "Developer Dave the Dev showed that talents such as Improved Serpent Sting sit 10,000 pixels off screen and can still be bought through API calls."
cover: "/images/library/lib-gaming-esports/cover.webp"
coverAlt: "Racing esports players at simulator rigs during a live event"
coverCredit: "Photo: Matti Blume / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DTM_esports,_EMS_2024,_Essen_(P1031995).jpg"
tags: [it-news, gaming, games]
date: 2026-12-06 07:15
---

Talents that Blizzard removed from World of Warcraft's new WoW: Forever servers can still be bought and used, because they are only hidden in the interface, not removed from the game. The developer and YouTuber Dave the Dev showed this in a video, and PC Gamer reported on it on 7 December.

https://youtu.be/AnMjXINqzNc

## 10,000 pixels off screen

Dave the Dev found that some of the removed talents are still active on the game's servers. He named Improved Serpent Sting, which Blizzard took out of WoW: Forever entirely, and Lightning Reflexes. Improved Serpent Sting still exists in the user interface, but it is placed about 10,000 pixels off screen, where no player can see or click it.

The game's own API, which addons and macros use, can still reach it. "You can put points in it, it goes to the server, it confirms it, and it shows up and it's affected in-game," Dave the Dev said. He used a macro to buy all five ranks of the talent. The talent points were spent, and the tooltip for Serpent Sting showed 10 percent more damage. That means the server accepted the change and applied the bonus.

## Not intended

"This is obviously not intended," Dave the Dev said. He added that he published the video "so it gets a lot of visibility," in the hope that Blizzard fixes it quickly rather than having players quietly exploit it.

PC Gamer described the hiding as most likely a quick fix that slipped through. Removing a talent properly would mean changing the server data and the talent trees, which takes more work and testing than moving a button out of sight. The site speculated that removing the talent fully could affect the hunter class, which relies on Serpent Sting.

## Why it matters

In an online game, a hidden but working talent gives an unfair advantage to the players who know about it. It also shows a common risk in game development: a feature that only disappears in the client can still be triggered if the server keeps accepting requests for it. The safe fix is for the server to reject the talent, not just the interface to hide it.

PC Gamer did not include a response from Blizzard. The finding was also covered by [Wowhead](https://www.wowhead.com/forever/news/removed-and-hidden-talents-can-be-activated-on-wow-forever-according-to-dave-on-384119).

Source: [PC Gamer](https://www.pcgamer.com/games/world-of-warcraft/wow-forever-has-removed-bugged-talents-that-can-be-accessed-via-chat-commands-because-theyre-just-tucked-away-10-000-pixels-off-screen/), 7 December 2026
