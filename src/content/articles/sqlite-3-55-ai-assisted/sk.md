---
title: "Tvorca SQLite: verzia 3.54.1 bola posledná, ktorú napísali iba ľudia"
description: "Richard Hipp potvrdil, že vývojári SQLite používajú AI nástroje na návrhy opráv a hľadanie chýb, každú zmenu však naďalej schvaľujú a commitujú ľudia."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Delená ergonomická klávesnica na programovanie"
coverCredit: "Foto: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-správy, open-source, softvér, ai]
date: 2026-12-09 07:33
---

SQLite, databázový engine zabudovaný v telefónoch, prehliadačoch a nespočetných aplikáciách, prešiel na vývoj s pomocou umelej inteligencie. Jeho tvorca D. Richard Hipp v rozhovore, ktorý zverejnil HackerNoon, uviedol, že SQLite 3.54.1 bola posledná verzia napísaná výlučne ľuďmi. Portál Linuxiac 7. decembra informoval, že verzia 3.55 je prvým vydaním vytvoreným s pomocou veľkých jazykových modelov. Hipp zmenu vysvetlil v príspevku na oficiálnom fóre SQLite.

## Kontrolu majú stále vývojári

Hipp jasne oddelil vývoj s pomocou AI od softvéru, ktorý AI píše samostatne. „Vývojári majú stále kontrolu. Vývojári stále robia všetky check-iny,“ napísal na fóre SQLite.

Podľa Linuxiacu nástroje LLM navrhujú opravy a upozorňujú na nedostatky v kóde, ktorý napísali vývojári SQLite. O tom, čo sa prijme a commitne, rozhodujú ľudia. Hipp je opatrný voči tomu, aby AI nástroje pracovali bez dozoru, a podľa neho fungujú najlepšie v rukách skúsených vývojárov. Zmenu prirovnal k parnej vŕtačke, ktorá zvýšila produktivitu robotníkov, no potrebu kvalifikovanej obsluhy neodstránila.

Správy neuvádzajú, ktoré konkrétne AI nástroje tím používa, ani čo sa vďaka nim v SQLite 3.55 zmenilo.

## Záplava hlásení chýb od AI

Rozhodnutiu predchádzal prudký nárast hlásení chýb generovaných umelou inteligenciou. Podľa Linuxiacu začali prichádzať v polovici októbra 2026. Malý tím SQLite predtým spracúval tri až štyri hlásenia denne, v niektoré dni ich však bolo viac než 40. Mnohé opisujú zriedkavé okrajové prípady, iné sú falošné poplachy od AI nástrojov, ktoré nesprávne pochopili dokumentáciu.

SQLite je známy mimoriadne prísnou kultúrou testovania a veľmi malým jadrom tímu a externé príspevky kódu bežným open source spôsobom neprijíma. Preto je zmena pozoruhodná: jeden z najrozšírenejších softvérov na svete teraz otvorene využíva pomoc AI pri vlastnom vývoji.

Rovnakú otázku riešia aj iné open source projekty. QEMU tento týždeň oznámil, že povolí príspevky vytvorené s pomocou AI, a podobné pravidlá zverejnil aj Alpine Linux.

## Čo to znamená pre vašu firmu

SQLite beží vo veľkej časti softvéru, ktorý firmy používajú a dodávajú. Model, v ktorom AI navrhuje a človek kontroluje a commituje, je praktickou šablónou pre tímy, ktoré chcú vyššiu produktivitu bez toho, aby sa vzdali zodpovednosti za svoj kód. Záplava hlásení je zároveň varovaním pre správcov projektov: AI nástroje nájdu aj skutočné okrajové prípady, no vytvárajú aj šum, ktorý berie čas recenzentom.

Zdroj: [Linuxiac](https://linuxiac.com/sqlite-creator-confirms-shift-to-ai-assisted-development/), [HackerNoon](https://hackernoon.com/the-last-human-release-of-sqlite), [SQLite Forum](https://sqlite.org/forum/forumpost/7fcd6bdd39c08efc)
