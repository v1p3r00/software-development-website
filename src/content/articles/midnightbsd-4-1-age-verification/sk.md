---
title: "MidnightBSD 4.1 prináša zabudované overovanie veku a prechod na OpenSSL 3.5"
description: "Desktopový systém BSD pridáva démona na overovanie veku a otázku na vek pri vytváraní účtu, OpenSSL aktualizuje z 1.1.1 na 3.5 a mení predvolený desktop."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Nálepky a odznaky o Linuxe a slobodnom softvéri na stole"
coverCredit: "Foto: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-správy, open source, bsd, overovanie veku]
date: 2026-12-13 07:20
image: /articles/midnightbsd-4-1-age-verification/share-sk.jpg
---

V sobotu vyšla verzia 4.1 systému MidnightBSD, operačného systému BSD zameraného na desktop. Okrem veľkej dávky bezpečnostných opráv a aktualizácií softvéru prináša aj overovanie veku zabudované priamo do základného systému. Pri vytváraní nového používateľského účtu sa systém spýta na vek. Projekt uvádza, že funkcia má splniť požiadavky Kalifornie, Colorada a Illinois.

Poznámky k vydaniu nesú dátum 12. decembra 2026. Inštalačné súbory sú k dispozícii pre architektúry amd64 a i386.

## Ako overovanie veku funguje

Podľa poznámok k vydaniu funkciu zabezpečujú dva nové nástroje, démon aged a utilita agectl. Phoronix opisuje, že démon aged beží predvolene a cez unixový socket odpovedá na otázky o vekovej kategórii. Príkaz adduser sa pri vytváraní nového používateľa pýta na vek a na vek sa pýta aj inštalátor verzie 4.1 pri nastavovaní používateľov.

Správca balíkov mport podporuje vekové obmedzenia, ktoré sa zadávajú v anotáciách balíkov. Nové funkcie agev_* v knižnici libutil umožňujú ostatným programom pracovať s vekovými údajmi systému.

Phoronix upozorňuje, že ide o reakciu na rôzne zákony amerických štátov, no dodáva, že niektoré z nich nakoniec softvér s otvoreným kódom vyňali. MidnightBSD funkciu aj tak zaviedol. Dostupná dokumentácia zatiaľ podrobne neopisuje, s akými vekovými kategóriami systém pracuje a čo s odpoveďami robia aplikácie.

## Bezpečnostné opravy a aktualizácie

Veľkú časť vydania tvoria bezpečnostné opravy nazbierané od verzie MidnightBSD 4.0 vrátane mnohých opráv jadra. Najväčšou zmenou medzi komponentmi je OpenSSL, ktoré skáče z radu 1.1.1 na verziu 3.5.10. OpenSSH je vo verzii 10.6p2 a správca balíkov mport vo verzii 2.8.8. Medzi ďalšie aktualizácie patria libarchive 3.8.11, OpenNTPD 7.9p1, tzdata 2026f a koreňové certifikáty NSS 3.131.1.

Pribudol aj voliteľný init systém prowld. Podpora architektúr MIPS, PowerPC a sparc64 bola odstránená.

Poznámky k vydaniu uvádzajú jeden dôležitý známy problém. Bezpečnostné upozornenie pre unbound sa nepodarilo včas opraviť, preto projekt odporúča inštalovať unbound z mports namiesto verzie v základnom systéme. Na i386 navyše niektoré inštalácie z DVD nenainštalujú všetky vybrané balíky.

## Nový predvolený desktop

Pri prvom štarte si používateľ vyberá desktopové prostredie. Novým predvoleným je MidnightBSD Workspace s vlastným správcom okien pre X11. Na výber sú aj Xfce, Cinnamon, MATE, GNOME, KDE Plasma a GNUstep s Window Makerom. Pri voľbe GNOME sa ako správca prihlásenia namiesto mlogind použije gdm.

## Čo to znamená pre vašu firmu

Zákony o overovaní veku začínajú siahať až na úroveň operačného systému a MidnightBSD už má funkčnú implementáciu v základnom systéme. Tento smer sa oplatí sledovať, aj keď MidnightBSD nepoužívate.

- Ak vyvíjate softvér alebo zariadenia pre americký trh, preverte, či sa na váš produkt môžu vzťahovať štátne pravidlá overovania veku a ako by sa dali využiť signály z operačného systému.
- Ak MidnightBSD používate na serveroch alebo desktopoch, naplánujte prechod na 4.1 kvôli bezpečnostným opravám a otestujte aplikácie, ktoré používajú OpenSSL, pretože skok z 1.1.1 na 3.5 môže starší kód rozbiť.
- Pri unbound sa riaďte odporúčaním z poznámok k vydaniu, kým nebude k dispozícii opravená verzia v základnom systéme.

Zdroj: [Phoronix](https://www.phoronix.com/news/MidnightBSD-4.1), [Poznámky k vydaniu MidnightBSD 4.1](https://www.midnightbsd.org/notes/4.1/index.html)
