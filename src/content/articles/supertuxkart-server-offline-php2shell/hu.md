---
title: "A php2shell hiba miatt lekapcsolta online szerverét a SuperTuxKart"
description: "Október 17-től támadási kísérleteket láttak, ezért óvatosságból leálltak."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, biztonság, játékok]
date: 2026-10-25 07:15
---

A nyílt forráskódú SuperTuxKart autóversenyes játék több online szolgáltatását lekapcsolta a PHP2Shell sebezhetőségek nyilvánosságra kerülése után. A csapat inkább leállította a kiegészítők oldala és a fiókok mögötti szervert, mint hogy támadást kockáztasson. A lépést 2026. október 24-én jelentette be a blogján, az OMG! Ubuntu másnap számolt be róla.

## Miért sötétült el a szerver

A PHP2Shell két sebezhetőség, a CVE-2026-109618 és a CVE-2026-109619 neve, amelyekkel a támadók PHP-n keresztül futtathatnak kódot a szervereken. Kihasználási kísérleteket már október 17-től rögzítettek, négy nappal a nyilvánosságra hozatal előtt. A Wikimedia, a DeviantArt és több kormányzati oldal is lekapcsolt rendszereket, hogy megerősítse őket.

A SuperTuxKart régi szervere elavult PHP-verziót futtatott, a frissítéshez több mint tízéves kódot kellett volna átírni. A csapat szerint biztonsági kockázatok miatt kényszerültek lekapcsolni a kiegészítők oldalát. Egy külső biztonsági csoport átnézte a kód egyes részeit, és azt tanácsolta, hogy átírás nélkül ne tegyék vissza.

## Mi működik továbbra is

Magát a játékot ez nem érinti. Az osztott képernyős és a helyi hálózati többjátékos mód ugyanúgy működik, és a kiegészítők letöltése is a játékból. Az online játék is működik a már regisztrált játékosoknak. A jelszó-visszaállítás, a ranglisták és új kiegészítők feltöltése nem érhető el, új fiók egyelőre nem hozható létre.

A csapat szerint betörést nem észleltek. A tanácsuk mégis egyértelmű: aki a SuperTuxKart Online jelszavát máshol is használja, ott most azonnal cserélje le. A szolgáltatás visszatérésekor mindenkinek új jelszót kell beállítania.

## Újraírás Pythonban

A csapat szerint a szerver modern biztonsági szabványok szerinti Python-alapú újraírása már korábban elindult, és részben működik. Az új szerver már kezeli az online játékot és a kiegészítők letöltését. A fióklétrehozás még hiányzik, és biztonsági auditra van szükség, mielőtt a meglévő fiókokat át lehet költöztetni. A csapat szerint a teljes funkciókészlet sok hetet vesz igénybe.

A projekt nem hagyja, hogy AI írja meg az új kódot. Az AI segíthet hibákat találni, de a kódot embereknek kell tesztelniük, elolvasniuk és jóváhagyniuk, a projekt AI-szabályzatával összhangban.

## Adománygyűjtés

A SuperTuxKart 4000 dolláros adománygyűjtést indított, amely november végéig tart. Egy kiberbiztonsági egyesület mérnöki munkával egészíti ki az adományokat ugyanakkora értékben. Az eset megmutatja, hogyan érintheti egy elterjedt szerveroldali hiba a kis önkéntes projekteket akkor is, ha a saját rendszerüket soha nem törték fel.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/supertuxkart-goes-offline-php2shell), 2026. október 25.
