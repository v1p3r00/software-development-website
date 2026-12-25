---
title: "3D tlačiareň Bambu Lab P2S hrá vďaka skriptu koledu Carol of the Bells"
description: "Bezplatný skript od Mostly Automated prehrá po dokončení tlače koledu iba pomocou G-kódu. Funguje na jedinom modeli a má prísne bezpečnostné limity."
cover: "/images/library/lib-3dp-printer/cover.webp"
coverAlt: "3D tlačiareň v prevádzke na hackerskom kongrese"
coverCredit: "Foto: Leonhard Lenz / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:3D_printer_at_35c3_01.jpg"
tags: [it-správy, maker, 3d-printing]
date: 2026-12-25 07:02
image: /articles/3d-printer-holiday-music-bambu/share-sk.jpg
---

YouTube kanál Mostly Automated urobil z 3D tlačiarne Bambu Lab P2S hudobný nástroj. Bezplatný skript pohybuje tlačovou hlavou tak, že tlačiareň zahrá koledu Carol of the Bells, pričom zvuk vydávajú motory. Projekt predstavil 24. decembra portál Hackaday.

Firmvér tlačiarne netreba meniť. Celý trik spočíva v G-kóde, teda v zozname pohybových príkazov, ktorými sa riadi každá 3D tlačiareň.

https://www.youtube.com/watch?v=W9RoavRJZ70

## Ako z pohybu vznikne tón

Krokový motor bzučí tónom, ktorého výška závisí od rýchlosti. Podľa Hackaday je každý tón jedným pohybom tlačovej hlavy a jeho výšku určuje rýchlosť. Čím rýchlejšie sa hlava pohybuje, tým vyšší tón zaznie.

Dokumentácia projektu uvádza aj vzorec: na každý hertz pripadá 0,2 milimetra za sekundu. Tón A s frekvenciou 440 Hz teda potrebuje pohyb rýchlosťou 88 milimetrov za sekundu. Hodnota je vypočítaná zo súčiastok pohonu a na skutočnej P2S ju nikto nezmeral.

Vysoké a hlboké tóny si podľa Hackaday vyžiadali rozdielne zrýchlenie. Zvuk vo videu je vyčistený a zmixovaný, aby bol príjemnejší, takže tlačiareň na vašom stole bude znieť drsnejšie.

## Skladba sa spustí po tlači

Hudba sa pridáva na koniec bežnej tlačovej úlohy. Začne sa až vtedy, keď záverečné príkazy od Bambu odrežú filament, vypnú ohrev a spustia podložku nadol.

- Samotná melódia trvá 84 sekúnd
- Štvorhlasná verzia, v ktorej hlasy zaznejú po sebe, trvá 5 minút a 45 sekúnd plus nastavenie polohy
- Na začiatku zaznejú štyri klopnutia a hudba nastúpi 2,4 sekundy po prvom z nich
- Skript opisuje spolu 16 hlasov

Carol of the Bells je dielom skladateľa Leontovyča z roku 1916 a patrí medzi voľné diela. Je to jediná skladba v projekte a vlastnú pridať nemôžete.

## Prísne bezpečnostné limity

Skript podporuje iba P2S s tryskou 0,4 mm. Hlava zostáva na malej ploche a nikdy neprekročí 200 milimetrov za sekundu. Ak je vytlačený predmet vyšší ako 20 milimetrov, skladba sa preskočí.

Program kontroluje aj vlastný výstup a odmietne pokračovať, ak nerozpozná záverečné príkazy od Bambu. Nevidí však predmety zabudnuté na podložke ani nezistí, že hlava stratila polohu. Dokumentácia žiada používateľov, aby zostali v miestnosti, nedávali ruky do blízkosti a boli pripravení stroj zastaviť.

Testovanie je zatiaľ obmedzené. Všetkých 16 hlasov zaznelo na jednej tlačiarni inou metódou a melódia sa z konca tlačovej úlohy prehrala raz, 21. decembra. Projekt nesúvisí s firmou Bambu Lab a je bez záruky.

## Starý koníček

Hranie hudby na tlačiarňach nie je novinka. V roku 2020 písal Hackaday o projekte z hackathonu, ktorý spojil niekoľko 3D tlačiarní a ovládal ich cez MIDI. Jedna tlačiareň dokázala zahrať najviac tri tóny naraz, jeden na každú os, takže s viacerými strojmi boli akordy bohatšie.

## Čo to znamená pre vás

Ak máte P2S a vyznáte sa v Bambu Studiu, môžete skript cez sviatky vyskúšať. Vytvorte si pre skladbu samostatný profil tlačiarne, aby bežné nastavenia zostali nedotknuté, a pred každou tlačou spustite na hotovom súbore kontrolný príkaz projektu. Melódiu si vypočujete aj bez tlačiarne, pretože skript vie v počítači vytvoriť zvukový súbor.

Na iných modeloch súbor nespúšťajte, polohy sú nastavené iba pre P2S.

Zdroje: [Hackaday](https://hackaday.com/2026/12/24/3d-printer-music-just-in-time-for-the-holidays/), [GitHub](https://github.com/Mostly-Automated/printer-music), [Hackaday](https://hackaday.com/2020/01/19/play-that-funky-3d-printer/)
