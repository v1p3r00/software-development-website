---
title: "Clip Sweeper v2 čistí disky s video projektmi na Macu"
description: "Bezplatná aplikácia pridáva import CSV z DaVinci Resolve a vizuálnu mapu disku."
cover: "/images/library/lib-creative-video-edit-2/cover.webp"
coverAlt: "Študenti filmu strihajú na svojich pracoviskách"
coverCredit: "Foto: Faculty of Dramatic Arts in Belgrade / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Editing_Department_of_Faculty_of_Dramatic_Arts_in_Belgrade,_students_work_(1).jpg"
tags: [it-správy, kreatívne nástroje, video, aplikácie]
date: 2026-07-08 10:45
---

Clip Sweeper, bezplatná aplikácia pre Mac na upratovanie diskov s video projektmi, vyšla vo verzii 2. Vydanie opísal web CineD 8. júla 2026. Nová verzia pridáva podporu projektov DaVinci Resolve, nové spôsoby, ako vidieť, kam ide miesto na disku, a bezpečnejšie mazanie. Je určená strihačom, ktorým disky zapĺňajú zábery, ktoré sa nikdy nedostali na časovú os.

## Problém

Video projekty rýchlo rastú. Karty z kamier sa kopírujú celé, proxy súbory a rendery sa hromadia a po odovzdaní zákazky si nikto nepamätá, ktoré klipy sa naozaj použili. Ručné mazanie je riskantné, pretože jediný chýbajúci súbor môže pokaziť projekt, ku ktorému sa klient neskôr chce vrátiť. Clip Sweeper analyzuje súbory projektov, nájde médiá, ktoré nepoužíva žiadna časová os, a pomáha uvoľniť miesto.

Aplikácia pochádza z dielne pod menom Leland Dutcher a vznikla ako nástroj na analýzu projektov Adobe Premiere Pro.

## Čo prináša verzia 2

Najväčšou novinkou je podpora DaVinci Resolve. Keďže Resolve ukladá projekty do databázy, a nie do samostatných súborov, postup je nepriamy. V Resolve sa vytvorí Smart Bin so všetkými klipmi s nulovým použitím, jeho metadáta sa exportujú do súboru CSV a ten sa importuje do Clip Sweeper. Aplikácia potom nájde médiá na disku a označí ich ako „DaVinci CSV“ namiesto „Unused“.

Podľa CineD sú ďalšie zmeny:

- Popri existujúcom tabuľkovom zobrazení pribudlo zobrazenie kariet s väčšími dlaždicami a náhľadom, ktorý sa prehráva pri pohybe myši.
- Nové zobrazenie mapy ukazuje uvoľniteľné médiá ako stromovú mapu úložiska, takže najväčší žrúti miesta sú hneď vidieť.
- Chránené priečinky vylúčia z upratovania stock zábery, zvukové efekty, grafiku a zdieľané podklady.
- Virtuálny kôš súbory pred odstránením odloží. Odtiaľ ich možno obnoviť, presunúť do Koša, presunúť na iný disk alebo natrvalo vymazať.
- Aplikácia zvládne stovky projektov, sieťové a cloudové disky a tisíce offline médií.

Náhľady fungujú pre profesionálne formáty vrátane MXF, Sony XDCAM, R3D, ARRIRAW, BRAW, ProRes a DNG, ako aj H.264 a HEVC. Aplikácia využíva Pro Video Formats od Apple, ak sú nainštalované, inak vstavaný záložný dekodér.

## Cena a požiadavky

Clip Sweeper v2 je zadarmo v Mac App Store a vyžaduje macOS 14 alebo novší.

## Prečo je to dôležité

Úložisko patrí medzi skryté priebežné náklady práce s videom, najmä pre nezávislých tvorcov a malé štúdiá, ktoré archív držia na lokálnych poliach RAID. Nástroje, ktoré upratujú bezpečne, umožňujú vrátiť chyby a chránia zdieľané knižnice, môžu ušetriť peniaze aj hodiny ručnej kontroly. Podpora Resolve, ktorý dnes používa veľa nezávislých strihačov, robí aplikáciu užitočnou pre oveľa väčšiu skupinu.

Písali o tom aj [blog Clip Sweeper](https://clipsweeper.com/blog/clip-sweeper-v2).

Zdroj: [CineD](https://www.cined.com/clip-sweeper-v2-now-available-free-mac-app-for-cleaning-video-project-drives/), 8. júla 2026
