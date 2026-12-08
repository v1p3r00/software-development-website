---
title: "Unreal Engine 6 will ship without Blueprints and the Actor Gameplay Framework"
description: "Epic first said both would be phased out over time. It now drops them from the start in favour of AI-driven tools."
cover: "/images/library/lib-gaming-controller-2/cover.webp"
coverAlt: "Pro game controller seen from the front"
coverCredit: "Photo: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Nintendo-Switch-Pro-Controller-FL.jpg"
tags: [it-news, gaming, game-dev]
date: 2026-11-23 22:15
---

Epic Games has changed its plans for Unreal Engine 6: the next version of the engine will ship without Blueprints, its visual scripting system, and without the Actor Gameplay Framework. Imran Khan reported the change for Game Developer on 23 November 2026, based on a post on the Unreal Engine website.

## What changed

In June, Epic said Blueprints and the Actor framework would be phased out over time but would still be available in UE6 as an option. That plan is gone. "UE6, including UE6 Early Access, won't include Blueprints or the Actor Gameplay Framework," writes Marcus Wassmer in the post "An update on Blueprints and the path to UE6". Gameplay in UE6 will be built with Verse, Epic's own programming language, and on Scene Graph, a new hierarchical framework. The post lists UE6's goals as "a new data model, a Verse-first architecture, modularity, and AI operability."

## AI to do the conversion

Instead of letting old and new systems coexist, Epic now expects AI to convert UE5 projects to UE6, possibly fully automatically. The company's argument is that the cost of AI tasks keeps falling while the complexity of a conversion stays about the same. As a test, Epic says it ported more than 20,000 Blueprints from Fortnite into a prototype of about 3 million lines of Verse, and is still checking performance, memory use and architecture. Epic says the change lets it "deliver UE6 on time (or sooner!)", but gives no release date. UE5 will keep getting targeted features, fixes and support in the meantime.

## Developers react

Blueprints are central to how many teams work, because designers and artists can build gameplay without writing code. Game Developer notes that Sandfall Interactive has said its hit Clair Obscur: Expedition 33 was "95 percent built" with Blueprints. Chet Faliszek, a former Valve writer, wrote on Bluesky that the change complicates work across disciplines and that his team will stay on UE5.

## What it means

For studios with large Blueprint-based projects, the decision raises hard questions about whether to move to UE6 at all, and how much they want to rely on AI-generated code they then have to maintain. For Epic, it is a bet that AI tools will make a clean break cheaper than years of backward compatibility.

Also reported by [Epic Games](https://www.unrealengine.com/news/an-update-on-blueprints-and-the-path-to-ue6).

Source: [Game Developer](https://www.gamedeveloper.com/programming/unreal-engine-6-to-remove-blueprints-and-actor-gameplay-framework-from-the-beginning), 23 November 2026
