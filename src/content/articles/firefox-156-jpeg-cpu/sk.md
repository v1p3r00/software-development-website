---
title: "Firefox 156 menej zaťažuje procesor pri veľkých JPEG"
description: "Obrázky zmenšuje už pri dekódovaní cez libjpeg-turbo a rýchlejšie spúšťa prehliadač PDF."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, open source, web]
date: 2026-09-15 01:15
---

Mozilla vydala Firefox 156. Aktualizácia dekóduje veľké obrázky JPEG s oveľa menšou spotrebou pamäte, zabudovaný prehliadač PDF spúšťa až o 45 percent rýchlejšie a opravuje chybu predchádzajúcej verzie, ktorá mohla prerušiť všetky sieťové pripojenia. Aktualizácia sa začala šíriť 15. septembra 2026, server OMG! Ubuntu o nej informoval o deň skôr, keď sa súbory objavili na serveroch Mozilly.

## Rýchlejšie dekódovanie JPEG

Firefox teraz používa škálovanie IDCT z knižnice libjpeg-turbo. Namiesto načítania obrázka v plnej veľkosti do pamäte a jeho následného zmenšenia ho prehliadač zmenšuje už pri dekódovaní. Merania v hlásení chyby od Mozilly ukazujú až 20-krát nižšiu spotrebu pamäte pri načítaní veľmi veľkých obrázkov a až dvakrát rýchlejšie dekódovanie. OMG! Ubuntu poznamenáva, že väčšina používateľov rozdiel nepocíti, pretože dekódovanie bolo rýchle už predtým. Zlepšenie je dôležité najmä na stránkach s obrovskými fotografiami a na počítačoch s malou pamäťou.

## Prehliadač PDF

Zabudovaný prehliadač PDF založený na PDF.js sa spúšťa až o 45 percent rýchlejšie. Jeho pracovný proces na pozadí sa teraz načíta skôr, nie až vtedy, keď je potrebný.

## Sponzorované návrhy

Sponzorované návrhy v paneli s adresou sú teraz aktívne pre používateľov vo Francúzsku, Nemecku a Taliansku. Vypnúť sa dajú v Nastaveniach, v časti Vyhľadávanie, Firefox Suggest, Návrhy od sponzorov.

## Opravy chýb

Vydanie opravuje chybu Firefoxu 155, pri ktorej zabudovaná bezplatná VPN mohla prerušiť všetky sieťové pripojenia. Ďalšie opravy sa týkajú obrázkov, ktoré sa pri presúvaní v editoroch formátovaného textu menili na text, zvuku FLAC v súboroch MP4, ktorý sa neprehrával napríklad na Bilibili, chýbajúcich titulkov v režime obraz v obraze, záložiek, ktoré pri hromadnom presune vyskočili z priečinka, a stránok HTTP, ktoré sa nenačítali pri zapnutom DNS cez HTTPS. Bezpečnostné opravy sú v [bulletine Mozilly mfsa2026-90](https://www.mozilla.org/security/advisories/mfsa2026-90/).

## Ako ho získať

Na Ubuntu sa Firefox aktualizuje na pozadí zo Snap Store a po pripravení aktualizácie vyzve na reštart. Vo Windows, macOS a pri linuxovej binárke od Mozilly sa aktualizácia inštaluje priamo z prehliadača. Ostatné linuxové distribúcie ju doručia cez vlastné repozitáre.

## Čo príde ďalej

Firefox 156 je druhé vydanie podľa nového harmonogramu Mozilly s dvoma vydaniami mesačne. Firefox 157 sa očakáva asi o dva týždne a ak zostane v pláne, môže z redizajnu Nova urobiť predvolený vzhľad.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/firefox-156-released), 15. septembra 2026
