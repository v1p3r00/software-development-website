---
title: "CISA nariadila rýchlu opravu dvoch zneužívaných chýb v Quantum CatDV Server"
description: "Útočníci si v softvéri na správu médií vytvorili vlastné účty správcu. Obe diery zatvára verzia 10.8.1, ktorá vyšla 4. decembra."
cover: "/images/library/lib-creative-studio/cover.webp"
coverAlt: "Réžia nahrávacieho štúdia"
coverCredit: "Foto: Iconicarecordings / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Iconica_Vegas_Recording_Studio,_Control_Room.jpg"
tags: [it-správy, security, vulnerabilities]
date: 2026-12-29 07:36
image: /articles/quantum-catdv-zero-days/share-sk.jpg
---

Americká agentúra pre kybernetickú bezpečnosť CISA zaradila 23. decembra 2026 dve chyby v Quantum CatDV Server na zoznam aktívne zneužívaných zraniteľností. Federálne civilné úrady dostali na opravu čas iba do 26. decembra. Podľa SecurityWeek sa obe chyby zneužívali ako zero-day, teda ešte pred vydaním opravy.

CatDV je softvér na správu videí a iných mediálnych súborov, ktorý sa predtým predával pod značkou Square Box. Videotímy v ňom majú katalóg svojich záberov, takže server býva blízko cenného materiálu.

## Dve chyby

- **CVE-2026-156441**, závažnosť 9,1 z 10. Server dostatočne neobmedzoval, kto smie vytvárať používateľské účty. Útočník si na diaľku mohol založiť účet správcu.
- **CVE-2026-156442**, závažnosť 7,7. Ide o SQL injection, teda prepašovanie databázových príkazov do požiadavky. Útočník musí byť prihlásený, potom môže údaje čítať alebo meniť.

Zasiahnuté sú všetky verzie CatDV Server staršie ako 10.8.1. Opravenú verziu 10.8.1 vydala spoločnosť Quantum 4. decembra.

## Ako útok prebiehal

Podľa Quantum útočníci využili zraniteľnosť v CatDV na vytvorenie neoprávnených účtov správcu. Potom sa cez ne prihlásili a pomocou funkcie na tvorbu zostáv zapisovali súbory na server.

Z tejto pozície môže votrelec spúšťať príkazy, čítať citlivé informácie o systéme, zbierať heslá a iné prihlasovacie údaje alebo meniť nastavenia a dáta servera.

Firma hovorí o zneužití v prostredí jediného zákazníka. Podľa jej vyjadrenia zatiaľ neexistuje potvrdený dôkaz o vymazaní alebo poškodení dát.

## Čo sa nevie

Článok SecurityWeek nemenuje zasiahnutého zákazníka ani útočníkov. Neuvádza ani technické stopy, napríklad adresy alebo názvy súborov, podľa ktorých by mohli hľadať iní. Jeden známy prípad nedokazuje, že ďalšie neboli, lebo účet správcu navyše sa dá ľahko prehliadnuť.

## Čo urobiť

Quantum žiada zákazníkov, aby okamžite prešli na dostupnú opravu.

Aktualizácia diery zatvorí, ale neodstráni účet, ktorý si už útočník vytvoril. CISA preto od úradov žiada aj kontrolu stôp po prieniku a rovnaký postup sa oplatí všetkým. Po inštalácii 10.8.1:

1. Prejdite zoznam správcov CatDV a zablokujte každý účet, ktorý nikto nepozná.
2. Hľadajte na serveri neočakávané súbory, najmä tie, ktoré vznikli cez tvorbu zostáv.
3. Ak nájdete niečo podozrivé, pred čistením si uložte logy a zmeňte heslá uložené na tomto stroji.

## Čo to znamená pre vašu firmu

Štúdiá, agentúry a marketingové oddelenia často berú mediálny server ako výrobné zariadenie, na ktoré je počas projektu lepšie nesiahať. Tento prípad ukazuje, prečo patrí na rovnaký zoznam aktualizácií ako poštový a webový server. Ak sa naň pripájajú externisti, dajte ho za VPN a prihlasovaciu stránku nenechávajte otvorenú celému internetu.

Ak vám CatDV prevádzkuje externá firma, písomne sa jej opýtajte, ktorá verzia beží a či skontrolovala účty správcov.

Zdroj: [SecurityWeek](https://www.securityweek.com/cisa-orders-urgent-fixes-for-two-quantum-catdv-zero-days/)
