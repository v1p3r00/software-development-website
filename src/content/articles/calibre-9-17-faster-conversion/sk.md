---
title: "Calibre 9.17 konvertuje e-knihy rýchlejšie a číta JPEG XL"
description: "Kompresia výstupu MOBI, AZW3 a PDB je rýchlejšia."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Dobrovoľník opravuje počítač na podujatí Linux Day"
coverCredit: "Foto: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-správy, linux, open source, aplikácie]
date: 2026-10-23 18:45
---

Calibre 9.17, nová verzia bezplatného správcu e-kníh, zrýchľuje konverziu do formátov Kindle a niektorých ďalších a pridáva podporu obrázkov JPEG XL. OMG! Ubuntu o vydaní informoval 23. októbra 2026. Úplný zoznam zmien je v [poznámkach k vydaniu na GitHube](https://github.com/kovidgoyal/calibre/releases/tag/v9.17.0).

## Rýchlejšia konverzia

Calibre pri vytváraní súborov MOBI, AZW3 a PDB komprimuje výstup. Táto kompresia je teraz rýchlejšia, takže konverzia kníh do týchto formátov trvá kratšie. MOBI a AZW3 sú formáty starších aj súčasných čítačiek Amazon Kindle, takže zmena pomôže mnohým používateľom, ktorí si do Kindlu nahrávajú vlastné knihy. Poznámky k vydaniu neuvádzajú presné čísla.

## Obrázky JPEG XL

Calibre teraz pri konverzii dokáže čítať obrázky JPEG XL v e-knihách a ďalších dokumentoch. JPEG XL je novší obrazový formát, ktorý ponúka vysokú kvalitu pri menšej veľkosti súboru a podporuje funkcie ako HDR. Jeho podpora sa rozširuje a nedávno ho pridal aj Firefox.

## Menšie vylepšenia

- aplikácia rešpektuje systémové nastavenie obmedzenia pohybu
- nástroj Check Book teraz kontroluje prístupnostné označenia (odkazy ARIA) a aktualizuje ich, keď automatická oprava zmení identifikátor
- pri vytváraní katalógu sa ako tvorca nastaví „calibre“ a ako dátum vydania dátum vytvorenia
- pridané alebo vylepšené sťahovanie správ pre The Economist, Associated Press a Scientific American
- drobné zmeny vo výbere postáv v dobrodružnej funkcii calibre založenej na AI

## Opravy chýb

Verzia 9.17 opravuje chyby v konverzii PDF a EPUB 3, ktoré priniesla verzia 9.16. Zdroje metadát Amazon a Google Images teraz na získavanie údajov používajú prehliadačový engine camoufox. Vlastná séria s rovnakým poradovým číslom sa teraz spoľahlivo uloží. Fulltextové vyhľadávanie opäť funguje v knižniciach bez súborov kníh a na starších firmvéroch Tolino je opravené spracovanie obálok Kobo. Farby tmavého režimu sú čitateľnejšie.

Opravy dostal aj vstavaný server obsahu, ktorý zdieľa knižnicu v sieti. Fulltextové vyhľadávanie sa teraz týka iba práve zobrazenej knižnice, pri prepnutí knižnice sa zobrazia správne knihy a desktopová aplikácia dostane upozornenie na konverzie vykonané cez server.

## Inštalácia

Odporúčaný spôsob na Linuxe je oficiálny inštalačný skript zo [stránky calibre](https://calibre-ebook.com/download), ktorý program stiahne a pridá položku do ponuky. Calibre je dostupný aj na Flathube a v Snap Store, no OMG! Ubuntu upozorňuje, že ide o neoficiálne zostavy, ktoré sa môžu od oficiálnej líšiť. Calibre vyvíja Kovid Goyal a nové verzie vychádzajú každých pár týždňov.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/calibre-9-17-faster-conversion), 23. októbra 2026
