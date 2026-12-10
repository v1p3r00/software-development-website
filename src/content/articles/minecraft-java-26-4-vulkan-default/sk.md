---
title: "Minecraft Java Edition 26.4 nastavuje Vulkan ako predvolený renderer a pridáva ľadové jaskyne"
description: "Aktualizácia Deep Freeze prepína Java Edition na Vulkan, OpenGL zostáva ako záloha. Prináša nový jaskynný biom, nepriateľa Frostbite a efekt Freezing."
cover: "/images/library/lib-gaming-pc-2/cover.webp"
coverAlt: "Herné PC so svietiacimi komponentmi za skleneným bokom"
coverCredit: "Foto: PantheraLeo1359531 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming-PC_20240426_HOF2496-HDR_RAW-Export.png"
tags: [it-správy, hry]
date: 2026-12-10 07:23
---

Mojang vydal Minecraft: Java Edition 26.4, aktualizáciu s názvom „Deep Freeze“, s ktorou PC verzia hry predvolene používa grafické rozhranie Vulkan. Oficiálne poznámky k vydaniu na minecraft.net sú datované 8. decembra. Popri zmene vykresľovania prináša aktualizácia nový jaskynný biom, nového nepriateľa, nové bloky a hudobnú funkciu pre jukeboxy.

## Predvolene Vulkan, OpenGL ako záloha

Java Edition sa dlho spoliehala na OpenGL, takže prechod mení spôsob, akým hra komunikuje s grafickým hardvérom na každom podporovanom PC. „Vulkan is now the default graphics backend,“ uvádzajú poznámky k vydaniu, teda Vulkan je odteraz predvoleným grafickým backendom. Hráči so starším hardvérom nezostanú bokom: ak počítač nepodporuje Vulkan 1.2, hra naďalej použije OpenGL.

Mojang zároveň zmiernil požiadavky na Vulkan. Backend už nepotrebuje rozšírenia dynamic rendering a push descriptor, čo môže rozšíriť okruh grafických kariet a ovládačov, na ktorých funguje. V nastaveniach videa už voľba „Prefer Vulkan“ pre Graphics API nie je experimentálna a „Default“ sa správa rovnako ako „Prefer Vulkan“. Podľa poznámok hra toto nastavenie po páde pri spustení sama nezmení.

GamingOnLinux, ktorý o vydaní informoval, upozorňuje, že záloha v podobe OpenGL nezostane navždy, pretože Mojang pokračuje v modernizácii hry. Poznámky k vydaniu dátum jej odstránenia neuvádzajú.

Za zmienku stoja ešte dve technické zmeny. Predvolená veľkosť haldy Javy sa teraz prispôsobuje systémovej pamäti, využije najviac 25 percent RAM a maximálne 4 GB. Hráči na Windowse navyše dostávajú novú experimentálnu voľbu „Prefer DXGI Present“.

## Ľadové jaskyne a Frostbite

Hlavnou obsahovou novinkou sú Ice Caves, nový jaskynný biom vo svete Overworld, ktorý sa generuje pod chladnejšími biomami. Tvorí ho najmä stlačený ľad (Packed Ice) a kalcit, zdobia ho cencúle, kôpky snehu a ľadové kryštály.

S jaskyňami prichádza aj nový nepriateľ. Frostbite je variant zombie, ktorý sa objavuje v studených biomoch a strieda útoky zblízka s hádzaním ľadových gúľ Ice Ball, ktoré cieľ odhodia. Nový efekt Freezing pomaly zmrazuje zasiahnutých hráčov aj tvory a chráni pred ním kožená zbroj. Zombie, Drowned a Husky sú voči mrznutiu imúnne, kožená zbroj im tiež bráni premeniť sa na Frostbite alebo Stray a Straye sa teraz objavujú vo viacerých studených biomoch.

Medzi novými blokmi sú Ice Crystal, Icicle, Brittle Ice, ktorý praská, keď naň hráč stúpi, Packed Ice Bricks a Snow Bricks, ako aj kompletné sady Calcite, Polished Calcite a Polished Calcite Bricks. Nový archetyp Cold Sulfur Cube za sebou pri pohybe zanecháva Frosted Ice.

## Hudba, hmla a prístupnosť

Jukeboxy dostávajú playlisty. Ak priamo nad jukebox umiestnite truhlicu, prehrá platne, ktoré sú v nej uložené. Podľa GamingOnLinux to funguje s obyčajnou truhlicou, truhlicou s pascou aj s akýmkoľvek variantom medenej truhlice. Pribudla aj nová hudobná platňa „Flurry“ od Hyper Potions.

Nové nastavenie videa „Improved Fog“ prelína oblohu s hmlou nad terénom. Predvolene je zapnuté, okrem grafickej predvoľby Fast. Herné obrazovky, napríklad pracovný stôl, teraz podporujú ovládanie klávesnicou a predčítanie. Obrazovku Social Interactions nahradila obrazovka „Other Players“ a pribudla nová obrazovka Player Options. Medzi jazyky pribudla jávčina a chavacano (Zamboanga).

## Čo to znamená pre vás

Ak vaša grafická karta podporuje Vulkan 1.2, hra sa po aktualizácii jednoducho spustí na Vulkane, starší hardvér bude ďalej fungovať cez OpenGL. Ak po aktualizácii niečo nevyzerá správne, prvým miestom na kontrolu je voľba Graphics API v nastaveniach videa, pričom hra ju po páde sama nemení. Ak používate módy, ktoré menia vykresľovanie, overte si, či už boli aktualizované pre 26.4, skôr než prepnete veľký svet. Ako pri každej väčšej verzii sa oplatí dôležité svety pred aktualizáciou zálohovať.

Zdroj: [Minecraft.net](https://www.minecraft.net/en-us/article/minecraft-java-edition-26-4), [GamingOnLinux](https://www.gamingonlinux.com/2026/12/minecraft-java-edition-26-4-deep-freeze-is-out-with-vulkan-as-the-default-lots-of-new-content/)
