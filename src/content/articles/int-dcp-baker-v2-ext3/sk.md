---
title: "INT DCP Baker v2 zapisuje kino balíky priamo na disky EXT3"
description: "Aplikácia pre Mac za 20 dolárov zapíše naraz na štyri disky a beží aj na Macoch s Intelom. Pre majiteľov v1 zadarmo."
cover: "/images/library/lib-creative-video-edit/cover.webp"
coverAlt: "Strižňa videa v rozhlasovej stanici"
coverCredit: "Foto: Joe Mabel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:KEXP_studio_03_-_video_editing_room.jpg"
tags: [it-správy, kreatívne nástroje, video, aplikácie]
date: 2026-12-07 18:45
---

Malý výrobca softvéru pre Mac Interceptor Inc. z Tokia vydal verziu 2 aplikácie INT DCP Baker, ktorá na Macu pripravuje disky na doručenie filmov do kín. Nová verzia zapisuje balíky digitálneho kina priamo na disky EXT3 alebo EXT2, v jednej úlohe zvládne až štyri disky a po novom beží aj na Macoch s procesormi Intel. CineD o vydaní informoval 7. decembra.

## Prečo je to dôležité pre filmárov

Kiná dostávajú filmy ako Digital Cinema Package (DCP) na pevnom disku a väčšina kinoserverov očakáva, že disk bude používať linuxový súborový systém EXT2 alebo EXT3. macOS tieto formáty sám zapisovať nevie, preto filmári a malé postprodukčné štúdiá často potrebovali na prípravu disku linuxový počítač alebo platenú službu. INT DCP Baker to zvládne priamo na Macu.

## Čo sa zmenilo vo verzii 2

Vývojár opisuje úplne prepracovanú architektúru postavenú na vlastnom ľahkom linuxovom virtuálnom stroji. Verzia 1 sa spoliehala na kontajnerový nástroj od Apple a najprv zapisovala do prechodného obrazu disku. Verzia 2 naformátuje disk ako EXT3 (predvolene) alebo EXT2, skopíruje DCP a potom spustí overenie. Podľa Interceptoru vynechanie obrazu disku výrazne skracuje čas spracovania a odstraňuje potrebu dočasného úložiska.

Kontroly sú zabudované. Pri kopírovaní aplikácia počíta hashe SHA-256 a krok overenia súbory načíta späť a porovná. Ku každému disku vznikne správa s časmi. Jedna úloha teraz môže zapisovať až na štyri cieľové disky, postupne alebo paralelne. Paralelný zápis funguje, keď je zdrojom priečinok DCP na úložisku čitateľnom pre Mac.

Medzi ďalšie novinky patrí pridávanie DCP na disky, ktoré už obsahujú dáta, kopírovanie DCP späť z médií EXT a voliteľný názov zväzku s dĺžkou do 16 bajtov.

## Cena a požiadavky

INT DCP Baker stojí jednorazovo 20 dolárov a od prvého spustenia ponúka sedemdňovú skúšobnú verziu. Majitelia verzie 1 majú aktualizáciu zadarmo. Verzia 2 beží na Macoch s Intelom aj Apple silicon s rovnakými funkciami a vyžaduje macOS 15 Sequoia alebo novší. Verzia 1 vyžadovala Apple silicon a macOS 26. Aplikácia používa pomocnú službu na pozadí, ktorú treba povoliť v Systémových nastaveniach v časti Položky prihlásenia a rozšírenia, a zápis na disky vyžaduje prihlásenie správcu. Aktuálna verzia je 2.0.3. Otvorený zdrojový kód pribaleného linuxového prostredia si možno stiahnuť od vývojára.

Pre nezávislých filmárov, ktorí posielajú filmy na festivaly, je nástroj za 20 dolárov, ktorý naraz zapíše a overí viac diskov pre kiná, lacnou alternatívou k externým službám.

CineD písal aj o [prvej verzii](https://www.cined.com/your-mac-can-finally-make-dcp-delivery-drives-int-dcp-baker-costs-just-20/).

Zdroj: [CineD](https://www.cined.com/int-dcp-baker-v2-released-direct-ext3-writing-four-drives-at-once-intel-mac-support/), 7. decembra 2026
