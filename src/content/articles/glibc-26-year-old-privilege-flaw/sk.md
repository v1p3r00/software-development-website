---
title: "Chyba v glibc stará 26 rokov umožňuje lokálnym používateľom zneužiť setuid programy, Ubuntu a Debian ju opravili"
description: "Zraniteľnosť CVE-2026-136270 v GNU C Library postihuje verzie 2.2 až 2.44 a môže viesť k eskalácii oprávnení. Ubuntu a Debian vydali opravené balíky."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, bezpečnosť, linux]
date: 2026-12-10 07:39
---

Zraniteľnosť v knižnici GNU C Library (glibc), ktorú používa väčšina linuxových distribúcií, môže lokálnemu používateľovi umožniť získať vyššie oprávnenia cez setuid programy. Chyba s označením CVE-2026-136270 a hodnotením 7,8 na stupnici CVSS bola zverejnená 8. decembra 2026. Postihuje glibc od verzie 2.2 po 2.44, siaha teda až k vydaniu z 10. novembra 2000. Ubuntu a Debian vydali opravené balíky v ten istý týždeň.

Podľa The Hacker News chybu objavil Ozgun Kultekin zo spoločnosti Wakefield, ktorá sa venuje hľadaniu a opravovaniu softvérových zraniteľností. Ide o najzávažnejšiu zo štyroch chýb glibc zverejnených v rovnakej sérii bezpečnostných upozornení.

## Ako chyba funguje

Keď program beží v režime bezpečného vykonávania (AT_SECURE), glibc má odstrániť premenné prostredia, ktorými by neprivilegovaný používateľ mohol ovplyvniť privilegovaný proces. Hlavným príkladom sú setuid binárky, ktoré nebežia s právami používateľa, ktorý ich spustil, ale s právami vlastníka, často roota.

V postihnutých verziách glibc z tohto prostredia neodstraňuje premennú `OUTPUT_CHARSET`. Tá určuje kódovanie znakov pre preložené správy programov. Hodnota nastavená bežným používateľom sa tak dostane až do privilegovaného programu.

Bezpečnostná firma Corgea vyskúšala, čo to umožňuje. Prevod dvoch znakov katakany do kódovania ISO-2022-JP vytvoril bajty, ktoré sa čítajú ako `%s%s`. Keď testovací kód odovzdal tento výstup funkcii `printf`, funkcia spracovala dva podstrčené argumenty. To je základ útoku cez formátovací reťazec, dlho známej triedy chýb, ktorá môže viesť k čítaniu alebo zápisu do pamäte.

## Obmedzenia zneužitia

Útok má niekoľko podmienok. Útočník už musí mať prístup k počítaču, musí ovládať prostredie programu a musí vedieť spúšťať štandardné setuid programy. Preložená správa sa navyše musí dostať do `printf` ako formátovací reťazec a zvolené `OUTPUT_CHARSET` nesmie byť kompatibilné s ASCII.

Testy firmy Corgea nedospeli k funkčnému útoku. "We found no public exploit," teda nenašli verejný exploit, uviedla firma. V čase zverejnenia neexistovali verejné správy o zneužívaní v praxi a chyba nebola v katalógu známych zneužívaných zraniteľností agentúry CISA. Distribúcie postavené na knižnici musl namiesto glibc, napríklad Alpine Linux, postihnuté nie sú, pokiaľ si zraniteľnú glibc nenainštalujú.

Prípad pripomína chybu Looney Tunables (CVE-2023-4911) zverejnenú v októbri 2023, ktorá tiež umožňovala lokálnu eskaláciu oprávnení cez premennú prostredia, v tom prípade `GLIBC_TUNABLES`.

## Ktoré systémy majú opravu

Ubuntu vydalo upozornenie USN-9730-1 v deň zverejnenia. Opravené verzie libc6 sú 2.44-1ubuntu2.2 pre Ubuntu 26.10, 2.43-2ubuntu2.8 pre 26.04 LTS, 2.39-0ubuntu8.13 pre 24.04 LTS a 2.35-0ubuntu3.19 pre 22.04 LTS. Ubuntu 20.04 a 18.04 LTS boli označené ako systémy, ktoré ešte treba vyhodnotiť.

Debian dodal opravy cez DSA-6693-1 a DLA-4975-1. Debian 13 (trixie) dostáva glibc 2.41-12+deb13u6 a Debian 12 (bookworm) verziu 2.36-9+deb12u15. Debian testing (forky) bol v čase zverejnenia stále vedený ako zraniteľný, hoci opravený zdrojový balík už bol prijatý do vetvy unstable.

V hlavnom projekte je oprava zapracovaná do glibc 2.45. Distribúcie ju dodávajú ako backport, takže číslo verzie nižšie ako 2.45 samo osebe neznamená, že je systém zraniteľný.

Rovnaká séria upozornení obsahuje ďalšie tri chyby glibc, ktoré tohtotýždňové aktualizácie Ubuntu a Debianu neopravujú. CVE-2026-146837 (CVSS 7,0) umožňuje cez premennú `LANG` a funkciu `catopen()` načítať katalóg správ z ľubovoľnej cesty, proti setuid a setgid programom však nefunguje. CVE-2026-146838 (CVSS 7,4) je pretečenie vyrovnávacej pamäte pri prevode širokých znakov, ktoré sa týka iba kódovania CP1255. CVE-2026-145112 (CVSS 3,7) je dvojité uvoľnenie pamäte v kóde regulárnych výrazov, ku ktorému dôjde iba pri zlyhaní alokácie pamäte.

## Čo to znamená pre vašu firmu

Riziko je najvyššie tam, kde môže príkazový riadok získať veľa ľudí alebo nedôveryhodný kód: na zdieľaných serveroch, zostavovacích strojoch a CI runneroch. Corgea odporúča po aktualizácii reštartovať systém, pretože bežiace procesy majú starú knižnicu načítanú až do reštartu. Ak aktualizácia zatiaľ nie je možná, firma navrhuje spúšťať nedôveryhodné CI úlohy v kontajneroch alebo virtuálnych strojoch bez setuid binárok.

Pre väčšinu tímov sú praktické kroky jasné: nainštalovať aktualizáciu distribúcie, overiť, že je nasadený opravený balík libc6 alebo glibc, a naplánovať reštarty. Systémy s Ubuntu 20.04, 18.04 alebo Debian testing treba sledovať, kým sa ich stav nepotvrdí.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/26-year-old-glibc-flaw-could-let-local.html)
