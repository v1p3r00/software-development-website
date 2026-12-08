---
title: "Chyby v AirDrop a Quick Share sa týkajú piatich miliárd zariadení"
description: "Opravy protokolov na zdieľanie súborov sa začali zavádzať."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Súprava nástrojov na otváranie zámkov"
coverCredit: "Foto: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-správy, bezpečnosť, zraniteľnosti, mobil]
date: 2026-06-30 09:15
---

Bezpečnostný výskum odhalil šesť zraniteľností v AirDrop od Apple a v Quick Share, systéme na zdieľanie súborov od Googlu a Samsungu, ktoré spolu ovplyvňujú viac než päť miliárd aktívnych zariadení. Help Net Security o práci tímu CISPA Helmholtz Center for Information Security z Nemecka (Arash Ale Ebrahim a Nils Ole Tippenhauer) informoval 30. júna 2026. Opravy sa už začali objavovať.

## Scenár útoku

Všetky chyby môže spustiť niekto v blízkosti s bežným notebookom s Wi-Fi zo vzdialenosti približne 10 až 30 metrov. Útočná strana nemusí zariadenie spárovať s cieľom ani sa pripojiť do rovnakej siete. Preto sú chyby dôležité na preplnených miestach ako vlaky, letiská a konferencie.

## AirDrop: tri chyby spôsobujúce pád

Všetky tri chyby v Apple zhodia proces, ktorý spracúva zdieľanie v blízkosti:

- Swift fatalError v smerovaní požiadaviek služby sharingd ukončí proces, keď dostane neznámu cestu. Jediná požiadavka naraz vyradí AirDrop, AirPlay, Handoff, Univerzálnu schránku aj Continuity Camera.
- Parser zoznamov vlastností XML od Apple nemá obmedzenie hĺbky. Približne 200 vnorených prvkov vyčerpá zásobník. Týka sa to macOS, iOS, watchOS, tvOS a visionOS.
- Dereferenciu nulového ukazovateľa v systémovom parseri HTTP možno vyvolať chybnými hlavičkami dĺžky a blokov.

Ide o chyby typu odopretie služby. Prerušia služby, no podľa opisu nedávajú útočnej strane kontrolu nad zariadením.

## Quick Share: tri vážnejšie zistenia

- Implementácia Samsungu spracúva aplikačné správy ešte pred dokončením výmeny kľúčov UKEY2. Na tri typy správ odpovedá bez výmeny akýchkoľvek tajomstiev.
- Po výmene kľúčov sa tri zo siedmich typov správ stále spracúvajú bez šifrovania. Útočná strana v tej istej sieti Wi-Fi môže udržať reláciu nažive a podsúvať serveru adresy podľa vlastného výberu.
- Klient pre Windows obsahuje chybu use-after-free, ktorá nastane, keď sa dve spojenia zrazia na rovnakom identifikátore. Google za ňu vyplatil odmenu. Výskumný tím potvrdil pád, no funkčný exploit nevytvoril.

## Hlavná príčina

Podľa štúdie je spoločný problém v architektúre. Bezpečnostné kontroly prebiehajú v jednotlivých obsluhách správ namiesto jedného centrálneho bodu. Podľa výskumného tímu (Arash Ale Ebrahim) by sa overovanie a šifrovanie malo vynucovať raz na hranici, nie spoliehať sa na jednotlivé obsluhy protokolu.

## Stav opráv

Apple opravil jednu chybu AirDrop v aktualizácii softvéru. Má číslo CVE, no oznámenie zatiaľ nebolo zverejnené. Ostatné hlásenia pre Apple sú stále v procese koordinovaného zverejnenia. Google opravil chybu use-after-free vo Windows a CVE sa očakáva. Dve chyby Samsungu sa stále preverujú.

Výskumný tím zverejnil svoj fuzzer, skripty spôsobujúce pád a poznámky k protokolom, aby systémy mohli testovať aj iní.

## Čo majú používatelia robiť

Inštalovať aktualizácie systému hneď, ako prídu. Ak je to možné, nastaviť AirDrop a Quick Share na príjem len od kontaktov alebo ich na verejných miestach vypnúť, keď ich netreba.

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/06/30/apple-airdrop-google-samsung-quick-share-vulnerabilities/), 30. júna 2026
