---
title: "The Ur Project zrýchlil vybrané balíky pre Linux až o 54 percent vďaka ladenému zostaveniu"
description: "Nová distribúcia od bývalého architekta Clear Linuxu trénuje programy na typickej práci ešte pred finálnym zostavením. Prvé testy pokrývajú tri balíky."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, open-source]
date: 2026-12-30 07:20
image: /articles/ur-project-linux-distribution/share-sk.jpg
---

The Ur Project, nová linuxová distribúcia pod vedením bývalého inžiniera Intelu Aukeho Koka, zverejnil prvé výsledky metódy zostavovania, ktorá zrýchľuje programy. V blogu z 25. decembra projekt uvádza zrýchlenie o 5 až 54 percent pri troch balíkoch. Phoronix o tom písal 29. decembra 2026.

Kok patril k architektom Clear Linuxu, distribúcie Intelu známej svojou rýchlosťou. Univerzálny operačný systém, ktorý vzniká v rámci The Ur Project, sa volá Sandcastle.

## Čo sa meralo

Porovnáva sa bežné zostavenie projektu s najlepšou kombináciou optimalizácií pre daný program:

- `jq`, nástroj na spracovanie dát JSON: o 28 až 54 percent rýchlejší
- `lua`, malý programovací jazyk: o 11 až 25 percent rýchlejší
- `sqlite3`, veľmi rozšírená databáza: o 5 až 11 percent rýchlejšia

Samotný autor označuje merania za rýchle a nedôkladné. Pochádzajú priamo z projektu a 54 percent je najlepší jednotlivý výsledok. Neznamená to, že sa o toľko zrýchli celý počítač.

## Ako metóda funguje

Väčšina distribúcií zostavuje programy so strednou úrovňou optimalizácie `-O2`. The Ur Project pridáva tri veci. Prvou je silnejšia úroveň `-O3`. Druhou je optimalizácia pri linkovaní (LTO), ktorá sa pozerá na celý program naraz, nie po jednotlivých súboroch.

Treťou je optimalizácia podľa profilu (PGO). Program sa najprv zostaví s meracími bodmi a dostane typickú prácu. Kompilátor potom podľa zaznamenaného profilu zrýchli časti, ktoré sa používajú najviac.

Dôležitý je dobrý tréning. Keď sa SQLite trénoval na vlastnej sade testov, analytické dotazy sa o 4 percentá spomalili. Realistická úloha s iba desiatimi riadkami ich zrýchlila o 6 až 7 percent.

## Prečo je to pre celú distribúciu ťažké

Distribúcia má veľa balíkov a každý potrebuje vlastnú tréningovú úlohu. Projekt chce navyše reprodukovateľné zostavenia, teda aby si ktokoľvek mohol vytvoriť rovnaký súbor a porovnať ho. Profily sa pri každom behu líšia, preto nemôžu vzniknúť jednoducho počas zostavovania.

The Ur Project preto profil najprv uloží a zaobchádza s ním ako s podpísanou súčasťou zdrojového kódu. Každý profil trénujú tri počítače. Ak sa jeden nezhoduje s ostatnými dvoma, zostavenie sa zastaví, kým ho neskontroluje človek. Programy s meracími bodmi sú podpísané osobitným kľúčom, takže sa nedajú nainštalovať omylom.

Má to svoju cenu. Každá aktualizácia takého balíka musí počkať na nový tréning, ktorý trvá minúty, a platí to aj pre bezpečnostné opravy.

## Čo bude ďalej

Autor od metódy všeobecne očakáva zrýchlenie výrazne nad desať percent, dodáva však, že to zatiaľ nie je dokázané. Ďalšie balíky sa majú trénovať v noci na vlastných počítačoch projektu, čo môže trvať týždne.

## Čo to znamená pre vás

Tento pokus sa oplatí sledovať, no zatiaľ nie je dôvodom na zmenu systému. Varovaním je samotný Clear Linux, ktorý Intel v roku 2025 ukončil bez prechodného obdobia.

Ak prevádzkujete vlastný softvér na serveroch, rovnaké nástroje máte k dispozícii aj vy. PGO aj LTO podporuje GCC. Začnite jedným programom, ktorý spotrebuje veľa procesorového času, trénujte ho na skutočných úlohách a merajte pred zmenou aj po nej.

Zdroj: [The Ur Project](https://ur.foo-projects.org/posts/pgo/), [Phoronix](https://www.phoronix.com/news/Ur-Project-PGO-LTO)
