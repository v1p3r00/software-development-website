---
title: "Vyšlo Wine 12.0-rc3 s 50 opravami vrátane chyby starej 19 rokov"
description: "Tretí kandidát na vydanie Wine 12.0 opravuje 50 známych chýb vrátane hlásenia z roku 2007 o menu v programe Reason. Stabilná verzia príde v januári."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, open source, wine]
date: 2026-12-20 07:24
image: /articles/wine-12-0-rc3-released/share-sk.jpg
---

Projekt Wine vydal Wine 12.0-rc3, tretieho týždenného kandidáta na vydanie na ceste k stabilnej verzii Wine 12.0. Zostava z 18. decembra podľa Phoronixu obsahuje 50 známych opráv chýb od predchádzajúceho kandidáta. Jedna z nich uzatvára hlásenie z roku 2007, ide teda o chybu starú 19 rokov.

## Chyba z roku 2007

Najstaršou opravou v tomto kole je chyba číslo 10845. Opisuje nefunkčné menu aplikácie v programe Reason, digitálnej zvukovej pracovnej stanici od firmy Propellerhead. Podľa Phoronixu sa zmena kódu, ktorá problém skutočne vyriešila, dostala do komponentu win32u už koncom októbra. Vývojári si až tento týždeň všimli, že vyriešila aj staré hlásenie, preto sa objavuje v zozname rc3.

Takéto dlhoročné hlásenia nie sú pri Wine výnimkou. Projekt sa snaží napodobniť správanie Windows tak presne, aby programy pre Windows bežali bez úprav na Linuxe, macOS a ďalších systémoch. Staršie aplikácie sa často spoliehajú na detaily Windows, ktoré sa ťažko napodobňujú, a oprava v jednej časti kódu môže nenápadne vyriešiť problémy nahlásené pred rokmi.

## Čo ďalšie je opravené

Ostatných 49 opráv sa týka rôzneho softvéru. Phoronix spomína problémy s MSYS, chyby pri inštalácii Adobe Creative Cloud, problémy s hernými ovládačmi a s Ubisoft Connect. Opravené je nefunkčné Alt+Tab v hre Guild Wars aj to, že sa nespúšťal Sony Vegas 13. Riešia sa aj problémy hry Euro Truck Simulator pod XWayland a viacero drobných chýb.

Pozornosť dostala aj podpora Waylandu. Opravy sa týkajú navigácie a aktivácie menu klávesnicou v pretekárskej hre e-Racer a problému klienta Steam pod XWayland. Wayland je v mnohých linuxových distribúciách predvoleným zobrazovacím serverom, takže tieto opravy pomôžu čoraz väčšej časti používateľov.

Pre porovnanie, predchádzajúci kandidát Wine 12.0-rc2 priniesol 29 opráv. Prvý kandidát na vydanie vyšiel začiatkom decembra. Počas tejto fázy sa projekt sústreďuje na opravy chýb namiesto nových funkcií.

## Kedy príde Wine 12.0

Kandidáti na vydanie budú vychádzať každý týždeň, kým nebude Wine 12.0 pripravené. Phoronix očakáva stabilné vydanie niekedy v januári 2027, čo zodpovedá zvyku projektu vydávať novú stabilnú verziu na začiatku roka. Úplný zoznam zmien v rc3 je na stránke vydania na WineHQ GitLabe.

## Čo to znamená pre vás

Pre väčšinu používateľov sú kandidáti na vydanie ukážkou. Kto spúšťa softvér pre Windows na Linuxe cez Wine alebo nástroje postavené na ňom, môže rc3 vyskúšať už teraz, overiť, či jeho aplikácie fungujú, a pred stabilným vydaním nahlásiť regresie. Používatelia programov ako Reason či Sony Vegas alebo hier ako Guild Wars a Euro Truck Simulator si môžu všimnúť konkrétne opravy. Kto uprednostňuje stabilné prostredie, môže počkať na januárové Wine 12.0, keď novú verziu zvyčajne preberajú distribúcie a odvodené projekty.

Zdroj: [Phoronix](https://www.phoronix.com/news/Wine-12.0-rc3-Released)
