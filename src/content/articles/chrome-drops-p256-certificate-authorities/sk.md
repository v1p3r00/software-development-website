---
title: "Chrome od marca 2027 prestane dôverovať certifikačným autoritám P-256"
description: "Weby, ktoré na ne spoliehajú, potrebujú nové certifikáty do 15. marca 2027."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Visiaci zámok a reťaz na starých dverách"
coverCredit: "Foto: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [ai-news, encryption]
date: 2026-12-15 04:00
---

Google Chrome od 15. marca 2027 prestane dôverovať certifikačným autoritám, ktorých kľúče používajú algoritmus ECDSA P-256. Po tomto dátume uvidia návštevníci webov s certifikátmi TLS, ktoré vedú k takej autorite, varovanie na celú stránku. Google zmenu oznámil na svojom bezpečnostnom blogu ako súčasť rýchlejšieho prechodu na postkvantovú kryptografiu.

## Čo sa mení

P-256, známa aj ako secp256r1, je jednou z najpoužívanejších eliptických kriviek na webe. Podobne ako iné metódy s eliptickými krivkami a RSA by ju dokázal prelomiť dostatočne veľký kvantový počítač. Google uvádza, že Chrome na postkvantovej kryptografii pracuje viac než desať rokov a teraz prechod zrýchľuje pre zvýšenú naliehavosť. Príspevok nemenuje konkrétny nový objav, no oznámenie prišlo v týždni, keď americká NSA vyzvala prevádzkovateľov systémov národnej bezpečnosti na okamžitý prechod na postkvantové šifrovanie.

Google nemenoval dotknuté autority. Uvádza, že kontaktoval všetky certifikačné autority s dotknutými kľúčmi.

## Čo musia urobiť majitelia webov

Google dáva krátky zoznam:

- skontrolovať, či niektorý certifikát v reťazci webu vydala autorita s kľúčom ECDSA P-256
- ak áno, do 15. marca 2027 získať náhradný certifikát od autority, ktorá taký kľúč nepoužíva, ideálne od takej, ktorá spĺňa normu CNSA 1.0
- presunúť vlastné kľúče servera z ECDSA P-256
- zapnúť hybridnú postkvantovú výmenu kľúčov X25519MLKEM768, ktorá spája klasickú metódu s novým štandardom ML-KEM

Pri väčšine webov zmenu vybaví poskytovateľ hostingu alebo certifikačná autorita, no majitelia by to mali overiť, nie predpokladať.

## Ďalší krok

Nová výmena kľúčov chráni prenos pred tým, aby ho niekto teraz zaznamenal a neskôr dešifroval. Na dokončenie prechodu potrebuje web aj postkvantové overovanie. Google plánuje podporiť Merkle Tree Certificates, nový formát certifikátov na tento účel, a začiatkom budúceho roka ich s autoritami sprístupniť. Testy kompatibility prebiehajú a väčšina ostatných veľkých prehliadačov podporu tiež ohlásila.

## Prečo je to dôležité

Chrome používa väčšina používateľov internetu na svete, takže jeho rozhodnutia o dôvere v praxi určujú pravidlá pre celý web. Termín len asi tri mesiace vopred je na pomery certifikačného odvetvia krátky a ukazuje, ako veľmi vzrástla naliehavosť postkvantovej bezpečnosti.

Zdroj: [Google](https://blog.google/security/keeping-https-connections-safe-in-chrome/), 3. decembra 2026
