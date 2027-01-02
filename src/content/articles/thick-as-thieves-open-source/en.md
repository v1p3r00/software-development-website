---
title: "Stealth game Thick As Thieves goes open source seven months after launch"
description: "OtherSide Entertainment put the code on GitHub under the MIT license and the assets under CC BY 4.0. Unreal Engine and some third-party parts are excluded."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Developers working on laptops at a hackathon"
coverCredit: "Photo: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-news, gaming, open-source]
date: 2027-01-02 07:01
image: /articles/thick-as-thieves-open-source/share.jpg
---

OtherSide Entertainment has published the source code of its heist game Thick As Thieves on GitHub. The release follows a difficult year for the studio, and comes only seven months after the game launched on May 20, 2026. Game World Observer covered it on December 25, and GamingOnLinux reported on it on December 30.

The code is under the MIT license, which lets anyone use, change and share it, also commercially, as long as the license text stays with it. The project page says the game's assets are available under CC BY 4.0. That license requires credit, a link to the license and a note about changes.

## What kind of game it is

Thick As Thieves is a stealth game built in Unreal Engine. Players take on one of two thieves, the Spider or the Chameleon, and steal from the nobility in the city of Kilcairn, alone or with a partner. It offers two maps and 16 contracts.

Reception was lukewarm. On Steam 65% of the 1,135 reviews counted by GamingOnLinux are positive, and the site described the game as quite short on content. Layoffs followed in June and July. According to Game World Observer, fewer than ten employees remained by early July. A final update was announced in August.

The studio "hopes that the gaming community will continue its legacy," Game World Observer writes. The game stays on sale on Steam.

## What is not covered by the license

Releasing a modern commercial game is complicated, because it contains other companies' work. The project page lists the exceptions:

- Unreal Engine itself remains under Epic's own license
- the Wwise audio software needs a license from Audiokinetic if you distribute it
- some animations and a few code files follow Epic's terms
- the game's name, the OtherSide name and the logo are not included

The studio replaced or removed some third-party material, so the open version is not identical to the one on Steam.

## How to build it

This is a project for experienced developers on Windows. You need the source code of Unreal Engine 5.5.4, a patch supplied by the studio and Visual Studio 2022. The large content files are separate downloads on the Releases page.

The game can be built without the Wwise files, but then it runs without sound. Anyone who simply wants to play should take the Steam version, which is also verified for the Steam Deck.

## Why such releases are rare

Studios usually keep the code of failed games, because licenses for engines, music and tools make publication slow and expensive. Many older games become open source only decades later, often through fans' work. Here the full project is available while the technology is still current.

That also has value for learning. Students and small teams can see how a professional studio organises missions, enemy behaviour and multiplayer in a finished Unreal project. GamingOnLinux calls the release good news for game preservation.

## What it means for you

If you make games, you can study the code and reuse parts of it in your own project. Check the list of exceptions first and keep the license notices. If you publish a modified version, use your own title, because the trademarks are not part of the offer.

If you only play, nothing changes today. New maps or fan versions are possible, but they depend on whether a community forms around the project. The studio has not promised further development.

Source: [GamingOnLinux](https://www.gamingonlinux.com/2026/12/thick-as-thieves-from-otherside-entertainment-goes-open-source/), [Game World Observer](https://gameworldobserver.com/2026/12/25/the-creators-of-the-failed-thick-as-thieves-have-released-the-games-source-code), [GitHub](https://github.com/othersideentertainment/thick-as-thieves)
