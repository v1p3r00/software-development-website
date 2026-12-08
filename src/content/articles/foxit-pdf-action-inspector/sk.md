---
title: "Foxit pridáva nástroj na skryté riziká v PDF"
description: "PDF Action Inspector hľadá v súboroch vložený JavaScript."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Tímy na hackerskej súťaži capture-the-flag na DEF CON"
coverCredit: "Foto: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-správy, bezpečnosť, nástroje]
date: 2026-03-31 19:45
---

Foxit pridal do svojho PDF editora bezpečnostný nástroj PDF Action Inspector. Funkcia prichádza s verziou Foxit PDF Editor 2026.1 pre Windows a macOS, o ktorej Help Net Security informoval 31. marca 2026. Nástroj v súboroch PDF hľadá vložený JavaScript a správanie, ktoré dokument mení samo od seba.

## Prečo treba PDF kontrolovať

PDF vyzerá ako statická stránka, no formát môže obsahovať aktívny obsah. JavaScript a automatické akcie sa môžu spustiť pri otvorení, tlači alebo uložení súboru. Podľa Foxitu môže takéto samomodifikujúce správanie obísť začiernenie, odhaliť citlivé údaje alebo zmeniť, čo dokument zobrazí či vytlačí, bez toho, aby si to čitateľ všimol.

Podľa vyjadrenia z vedenia Foxit Software (Evan Reiss, marketing) si väčšina organizácií neuvedomuje, že aj bežné dokumenty môžu obsahovať aktívny kód. PDF Action Inspector podľa tohto vyjadrenia ukazuje tímom správanie, ktoré by inak zostalo skryté.

Nástroj tieto prvky hľadá skôr, než sa používateľ na dokument spoľahne, napríklad pred odoslaním začiernenej zmluvy alebo podpísaním formulára. Foxit nezverejnil technické podrobnosti o tom, ako kontrola funguje, a z oznámenia nie je jasné, či je funkcia spoplatnená zvlášť.

## Ďalšie zmeny vo verzii 2026.1

Vydanie prináša aj ďalšie novinky:

- Microsoft Azure Information Protection je teraz súčasťou verzie z Mac App Store.
- Verzie Foxit PDF Editor a PDF Reader pre Mac dokážu otvoriť PDF chránené systémom FileOpen.
- Licencovanie a prihlasovanie sú stabilnejšie a nová stránka licencií zobrazuje podrobnosti o predplatnom.
- Aktualizované boli postupy pre anotácie, rozdeľovanie súborov a extrakciu strán.
- Vstavaný AI asistent dostal nové nastavenia pre bezpečnosť, správu a súlad s predpismi.

Foxit PDF Editor 2026.1 je dostupný už teraz.

## Prečo na tom záleží

PDF patria k najbežnejším súborom v podnikaní, v práve aj vo verejnej správe a často slúžia na šírenie phishingu a malvéru. Chybné začiernenia, pri ktorých v zverejnenom dokumente zostal skrytý text, už v minulosti spôsobili nepríjemné úniky. Nástroj, ktorý ukáže aktívny obsah v súbore, dáva právnym, bezpečnostným tímom aj tímom pre súlad s predpismi ďalšiu kontrolu predtým, ako dokumenty opustia organizáciu.

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/03/31/foxit-pdf-action-inspector-windows-macos/), 31. marca 2026
