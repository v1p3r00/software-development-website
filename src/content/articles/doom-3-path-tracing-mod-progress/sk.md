---
title: "Path tracing mód pre Doom 3 je o krok bližšie"
description: "Modderi ukázali nový pokrok v plnom ray tracingu pre strieľačku z roku 2004."
cover: "/images/library/lib-gaming-setup/cover.webp"
coverAlt: "Dva monitory, klávesnica a myš na stole v hernej izbe"
coverCredit: "Foto: Shixart1985 / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Dual_monitor_setup_in_a_gaming_room_with_keyboard_and_mouse_in_focus.jpg"
tags: [it-správy, hry, modding]
date: 2026-04-29 14:15
---

Verzia hry Doom 3 so sledovaním ciest (path tracing) sa možno posunula o krok bližšie. Modder pod menom Justin Marshall pridal do oficiálneho editora úrovní Doom 3 podporu DirectX 12 a DirectX Raytracing (DXR). DSOGaming o tejto práci informoval 29. apríla 2026.

## Prečo je Doom 3 ťažký prípad

Doom 3 vyšiel v roku 2004 a beží na engine id Tech 4 postavenom na OpenGL. Preto je ťažké použiť ho s nástrojom RTX Remix od Nvidie, ktorým modderi pridávajú path tracing do starších hier pre PC. RTX Remix funguje tak, že zachytáva volania DirectX 8 a DirectX 9 z hier s pevným vykresľovacím reťazcom, a do hry na OpenGL, ako je Doom 3, sa jednoducho napojiť nedokáže.

Mod s path tracingom pre Doom 3 preto potrebuje inú cestu: samotný renderer treba rozšíriť alebo nahradiť takým, ktorý podporuje ray tracing.

## Čo sa podarilo

Prvým krokom bol editor úrovní, ktorý id Software dodalo s hrou. Pridaním renderera DX12 a DXR do editora vznikla v nástrojoch Doom 3 vykresľovacia cesta schopná ray tracingu. DSOGaming to považuje za krok k tomu, aby sa rovnaká technológia dostala aj do samotnej hry.

Zdrojový kód id Tech 4 je od roku 2011 verejný pod licenciou GPL, čo takúto hlbokú prácu s enginom umožňuje.

## Čo bude ďalej

Dátum vydania ani hrateľná verzia zatiaľ nie sú. Úplný mod by musel nový renderer preniesť do hry a zvládnuť dynamické svetlá a tiene Doom 3, ktoré sú základom jeho hororovej atmosféry. Path tracing by mohol tmavé chodby ukázať úplne inak, s realistickým odrazom svetla a mäkkými tieňmi.

Doom 3 má dlhú históriu modov vrátane komunitných portov ako dhewm3 a RBDOOM-3-BFG, vďaka ktorým hra beží aj na moderných systémoch.

Zdroj: [DSOGaming](https://www.dsogaming.com/news/we-may-be-one-step-closer-to-a-doom-3-path-tracing-mod/), 29. apríla 2026
