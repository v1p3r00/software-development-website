---
title: "Deväť rokov stará chyba v jadre Linuxu umožňuje spoľahlivo získať root"
description: "Copy Fail od Theori, CVE-2026-31431, sa týka väčšiny veľkých distribúcií a má verejný exploit."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Súprava nástrojov na otváranie zámkov"
coverCredit: "Foto: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-správy, bezpečnosť, linux, jadro, zraniteľnosti]
date: 2026-04-30 14:45
---

Zraniteľnosť jadra Linuxu s názvom Copy Fail a označením CVE-2026-31431 umožňuje lokálnemu používateľovi bez oprávnení zapisovať do vyrovnávacej pamäte obsahu ľubovoľného súboru, ktorý môže čítať, vrátane systémových programov len na čítanie. Dá sa to využiť na získanie oprávnení root. Chyba bola zverejnená v mailing liste oss-security 29. apríla 2026 a Help Net Security o nej informoval 30. apríla 2026. K dispozícii je aj verejný proof of concept exploit.

## Kde je chyba

Chyba sa nachádza v kryptografickom API jadra, konkrétne v rozhraní AF_ALG, cez ktoré programy používateľov môžu cez sockety využívať kryptografiu jadra. Zasiahnutý je kód `algif_aead.c` a cesta AEAD `authencesn`. Chybu do jadra 4.14 priniesol commit 72548b093ee3, takže zasiahnuté sú jadrá približne z posledných ôsmich rokov, ak nie sú opravené.

## Ako funguje

Podľa príspevku v oss-security chyba dáva útočníkovi možnosť zapisovať do page cache, teda pamäte, kde jadro uchováva kópie nedávno čítaných súborov. Každá požiadavka prepíše 4 bajty, ktoré si útočník zvolí, na zvolenom mieste súboru zapojeného do operácie. Opakovanými požiadavkami sa dá upraviť viac miest. Platný autentifikačný tag nie je potrebný, pretože zápis prebehne skôr, než kontrola tagu zlyhá.

Zmenou kópie programu so setuid alebo iného spustiteľného súboru len na čítanie v pamäti môže útočník dosiahnuť, že systém spustí upravený kód s vyššími oprávneniami. Zmena existuje len v pamäti a zmizne, keď sa stránka z vyrovnávacej pamäte uvoľní, no to stačí na získanie práv root.

## Kto ju našiel

Príspevok v oss-security odkazuje na technický rozbor od Xint a repozitár s proof of concept od bezpečnostnej firmy Theori, ktorá za ním stojí.

## Opravy a zmiernenie

Oprava ruší operáciu AEAD vykonávanú na mieste a ponecháva len kopírovanie pridružených dát. Je súčasťou jadier 6.18.22, 6.19.12 a 7.0 a používatelia by mali inštalovať aktualizácie jadra od svojej distribúcie, hneď ako budú dostupné. Kto nemôže aktualizovať hneď, môže zraniteľný modul zablokovať. Odporúčaným riešením je pridať riadok `install algif_aead /bin/false` napríklad do súboru `/etc/modprobe.d/disable-algif.conf` a potom modul uvoľniť príkazom `rmmod algif_aead`.

## Prečo na tom záleží

Chyby umožňujúce lokálne zvýšenie oprávnení sú obzvlášť nebezpečné na zdieľaných systémoch: cloudových serveroch, CI runneroch, hostingových a kontajnerových platformách, kde jedno jadro zdieľa veľa používateľov alebo úloh. S verejným exploitom a chybou siahajúcou do roku 2017 by mali správcovia Copy Fail považovať za naliehavú opravu.

Písali o tom aj: [oss-security](https://openwall.com/lists/oss-security/2026/04/29/23)

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/04/30/copyfail-linux-lpe-vulnerability-cve-2026-31431/), 30. apríla 2026
