---
title: "Vyšiel Linux 7.4-ck2 od Cona Kolivasa s novším plánovačom MuQSS pre desktop a hry"
description: "Nové záplaty opravujú nesprávne čítanie záťaže procesora, ktoré ovplyvňovalo riadenie frekvencie. Kód ostáva mimo oficiálneho jadra Linuxu."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Dobrovoľník opravuje počítač na podujatí Linux Day"
coverCredit: "Foto: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-správy, linux, open-source]
date: 2026-12-30 07:24
image: /articles/muqss-linux-7-4-ck2/share-sk.jpg
---

Linux 7.4-ck2, nová sada záplat pre jadro Linuxu z dielne Cona Kolivasa, vyšla 29. decembra 2026. Obsahuje plánovač MuQSS vo verzii 0.33 a je určený pre stabilné jadro Linux 7.4, uvádza Phoronix.

Plánovač je časť jadra, ktorá rozhoduje, ktorý program a ako dlho smie používať procesor. Keď je počítač vyťažený, závisí od neho aj to, či sa myš, hra alebo video nebudú sekať.

## Čo táto verzia opravuje

Hlavná zmena sa týka merania záťaže procesora. Jadro podľa tohto údaja vyberá frekvenciu procesora. Ak záťaž prečíta nesprávne, čip môže bežať rýchlosťou, ktorá nezodpovedá práci.

Podľa Phoronixu sa chyby prejavovali pri dvoch súčastiach:

- **schedutil**, ktorý nastavuje frekvenciu podľa údajov z plánovača
- **Intel P-State v pasívnom režime**, teda ovládač procesorov Intel v režime, v ktorom výber rýchlosti necháva na takéto všeobecné nástroje jadra

Záplaty sú zároveň prenesené na aktuálny kód Linuxu 7.4. Oznámenie vyšlo v mailovej konferencii vývojárov jadra.

## Návrat po desiatich rokoch

Kolivasove záplaty mali už pred rokmi za cieľ, aby desktopy a mobilné zariadenia reagovali rýchlejšie. Z jedného zo starších plánovačov sa vyvinul MuQSS. Práca sa potom zastavila pre nedostatok času.

Návrat prišiel 17. augusta 2026 s verziou Linux 7.2-ck1. V oznámení stálo, že od opustenia projektu prešlo desať rokov a že dôvodom návratu sú jazykové modely AI, ktoré veľmi uľahčili spájanie kódu aj vývoj.

Už augustová verzia bola viac než jednoduchá aktualizácia. Na hybridných procesoroch Intel zohľadňuje rozdiel medzi výkonnými a úspornými jadrami a pri delení času procesora berie do úvahy aj čítanie a zápis dát.

## Prečo nie je v oficiálnom jadre

Kolivas neplánuje poslať kód do hlavného jadra Linuxu a chce ho udržiavať samostatne. Phoronix to spája s frustráciou z vývoja hlavného jadra v posledných dvoch desaťročiach.

Pre používateľov to má dôsledky. Záplaty treba prispôsobiť každej novej verzii jadra a všetko závisí od jedného človeka. Väčšina distribúcií ich predvolene obsahovať nebude.

Ani jeden z dvoch článkov Phoronixu neuvádza výsledky meraní. V auguste web sľúbil, že záplaty otestuje na modernom hardvéri. Kým také merania nevyjdú, vyššia rýchlosť alebo plynulosť je cieľom projektu, nie dokázaným výsledkom.

## Čo to znamená pre vás

Ak váš počítač s Linuxom funguje dobre, nemusíte robiť nič. Štandardné jadro vašej distribúcie je bezpečnejšia voľba, lebo dostáva bezpečnostné opravy automaticky.

Ak radi experimentujete, myslite na toto:

- Upravené jadro nainštalujte vedľa štandardného, aby ste si pri štarte mohli vybrať to pôvodné.
- Porovnajte obe na rovnakej hre alebo úlohe a sledujte aj časy snímok, nielen priemernú rýchlosť.
- Nepoužívajte ho na serveri ani na pracovnom počítači, ak nemáte cestu späť.
- Pravidelne kontrolujte aktualizácie, pretože k vlastnému jadru bezpečnostné opravy samy neprídu.

Zdroj: [Phoronix](https://www.phoronix.com/news/MuQSS-Linux-7.4-ck2), [Phoronix, august 2026](https://www.phoronix.com/news/Con-Kolivas-Linux-Patches-2026)
