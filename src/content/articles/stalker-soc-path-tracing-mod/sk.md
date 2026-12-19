---
title: "Mód X-Ray DXR prináša natívny path tracing v DirectX 12 do pôvodného S.T.A.L.K.E.R.: Shadow of Chernobyl"
description: "Verejná beta X-Ray DXR od moddera zxcchel pridáva do strieľačky z roku 2007 path tracing, DLSS Ray Reconstruction a 3D dážď. Zatiaľ len pre Nvidia RTX."
cover: "/images/library/lib-gaming-pc/cover.webp"
coverAlt: "Herná zostava PC s monitorom, klávesnicou a reproduktormi"
coverCredit: "Foto: Brian Wong / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming_PC-Setup_-_Astaroth-_The_Completed_System.jpg"
tags: [it-správy, modding, gaming, ray-tracing]
date: 2026-12-19 07:26
image: /articles/stalker-soc-path-tracing-mod/share-sk.jpg
---

Na GitHube vyšiel mód X-Ray DXR od moddera s prezývkou zxcchel, ktorý do hry S.T.A.L.K.E.R.: Shadow of Chernobyl pridáva natívny path tracing v DirectX 12. Ide o strieľačku štúdia GSC Game World z roku 2007, odohrávajúcu sa v černobyľskej uzavretej zóne. O vydaní informoval 17. decembra 2026 web DSOGaming. Mód je verejná beta a zatiaľ funguje iba na grafických kartách Nvidia GeForce RTX.

https://youtu.be/MMM-pcXoT9I

## Čo mód mení

Path tracing simuluje, ako sa svetlo šíri a odráža v scéne, namiesto toho, aby ho len približoval staršími technikami, s ktorými hra vyšla. V X-Ray DXR to znamená mäkké tiene počítané path tracingom, globálne osvetlenie s viacnásobnými odrazmi, ktoré odrazeným svetlom presvetlí tmavé kúty, a čisté odrazy na skle a vode.

Prepracované sú aj atmosféra a počasie. Mód pridáva trojrozmerné volumetrické osvetlenie a hmlu, takže slnečné lúče, baterky, táboráky a herné udalosti osvetľujú svet fyzikálne vernejšie. Dážď sa teraz vykresľuje v 3D, reaguje na vietor a vytvára vlnky v mlákach. Ďalšími novinkami sú HDR bloom, adaptácia oka, hĺbka ostrosti a trojrozmerné stopy striel.

Pre čistý obraz a hrateľnú snímkovú frekvenciu mód využíva technológiu Nvidia DLSS Ray Reconstruction, ktorá namiesto ručne ladených filtrov šumu používa model AI, a tiež radiačnú vyrovnávaciu pamäť SHARC. Živý ovládací panel, ktorý sa otvára klávesom Insert, umožňuje počas hrania meniť predvoľby, režimy DLSS, svetlo a hmlu. Súčasťou je aj vyladená predvoľba. Kláves Home zapína prekrytie s údajmi o výkone.

## Požiadavky

Podľa stránky projektu na GitHube X-Ray DXR vyžaduje:

- 64-bitový Windows 10 alebo 11, verzia 2004 alebo novšia
- Kartu Nvidia GeForce RTX série 20, 30, 40 alebo 50 s aktuálnymi ovládačmi
- Čistú inštaláciu Shadow of Chernobyl vo verzii 1.0006 zo Steamu, GOG alebo z pôvodného vydania
- Balík Microsoft Visual C++ 2015-2022 x64 redistributable

Ako orientačný údaj stránka projektu uvádza 65 až 85 snímok za sekundu v rozlíšení 1080p na karte RTX 3080 s 10 GB pamäte, s upscalingom DLSS z 720p. DSOGaming opisuje mód ako určený pre výkonné grafické karty.

Inštalácia spočíva v rozbalení archívu bety do priečinka hry a spustení 64-bitového spúšťača enginu v priečinku bin_x64, s rendererom nastaveným na Enhanced Full Dynamic Lighting.

## Obmedzenia bety

Stránka na GitHube uvádza známe problémy: občasné chyby vo vykresľovaní častíc a duchovanie, zvláštne správanie hmly pri niektorých prechodoch alebo uhloch kamery a zašumené odrazy na priezoroch oblekov postáv.

Mód stavia na OGSR-Engine, komunitnej verzii enginu X-Ray. Zmeny v engine sú v repozitári ako open source, samotný renderer a skompilované shadery sa však zatiaľ šíria len ako binárne súbory a zdrojový kód má prísť neskôr. Knižnica DLSS od Nvidie sa šíri pod vlastnou licenciou Nvidie.

## Čo bude ďalej

V pláne je podpora grafických kariet AMD a Intel vrátane FSR a XeSS na upscaling a odstraňovanie šumu. Pripravuje sa aj prenos renderera na engine xray-monolith, čím by sa dostal k hráčom S.T.A.L.K.E.R. Anomaly a balíka módov GAMMA.

## Čo to znamená pre vás

Ak vlastníte pôvodný Shadow of Chernobyl a kartu Nvidia RTX, môžete mód vyskúšať už teraz, ideálne na samostatnej čistej kópii hry, keďže ide o betu. Hráči s hardvérom AMD alebo Intel si musia počkať na neskoršiu aktualizáciu. Fanúšikovia Anomaly a GAMMA by mali sledovať plánovaný prenos.

Zdroj: [DSOGaming](https://www.dsogaming.com/mods/s-t-a-l-k-e-r-shadow-of-chernobyl-mod-adds-path-tracing/), [GitHub: X-Ray DXR](https://github.com/zxcchel/X-Ray-DXR)
