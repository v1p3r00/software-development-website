---
title: "Redox OS pridáva do desktopu Orbital počiatočnú podporu Waylandu, spracovanie nedostatku pamäte a obnovu systému"
description: "Novembrová správa operačného systému napísaného v Ruste uvádza Wayland aplikácie vedľa okien Orbitalu, základné spracovanie OOM a rýchlejšie volanie poll."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Vývojári pracujú na notebookoch na hackathone"
coverCredit: "Foto: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-správy, open source]
date: 2026-12-11 07:01
image: /articles/redox-os-wayland-orbital/share-sk.jpg
---

Redox OS, operačný systém s mikrojadrom napísaný v Ruste, už dokáže spúšťať Wayland aplikácie vo vlastnom desktopovom prostredí Orbital. Mesačná správa projektu za november, ktorú v stredu 9. decembra zhrnul portál Phoronix, uvádza počiatočnú podporu Waylandu pre Orbital, základné spracovanie nedostatku pamäte v jadre a prvú verziu obnovy systému, popri vylepšeniach výkonu a sérii opráv.

Redox sa vyvíja už viac ako desať rokov ako unixový systém postavený od nuly, s vlastným mikrojadrom, vlastnou knižnicou jazyka C (relibc), vlastným súborovým systémom (RedoxFS) a vlastným zobrazovacím serverom a správcom okien Orbital. Projekt každý mesiac zverejňuje na svojom webe príspevok „This Month in Redox“ a Phoronix pravidelne sumarizuje jeho hlavné body.

## Wayland vedľa Orbitalu

Hlavnou novinkou je to, čo správa nazýva počiatočnou podporou Waylandu. Podľa portálu Phoronix môžu okná Orbitalu a okná Waylandu zdieľať jeden zobrazovací server so softvérovým vykresľovaním a spúšťať sa na ňom dajú aplikácie GTK3 aj ďalšie Wayland aplikácie.

Novinka nadväzuje na prácu z tohto roka. V júni projekt vyvinul pre Orbital backend GTK3, ktorý mal zlepšiť výkon, znížiť počet chýb a odstrániť réžiu vrstvy X11, a pridal aj zlomkové škálovanie pre displeje s vysokým rozlíšením. Phoronix o tom písal v júli. Keďže Wayland klienti teraz bežia priamo, Redox môže v princípe využiť veľkú ponuku linuxového desktopového softvéru pre Wayland. Vykresľovanie je však zatiaľ softvérové, takže graficky náročné programy nebudú rýchle.

## Pamäť a obnova

Druhou dôležitou zmenou je základné spracovanie nedostatku pamäte (OOM) v jadre. Phoronix upozorňuje, že nové riešenie má ešte obmedzenia, ide teda o prvý krok, nie o hotovú funkciu.

Treťou je počiatočná podpora obnovy systému. Ak sa inštalácia Redoxu už nespustí, jej oddiel RedoxFS sa dá pripojiť na počítači s Linuxom a odtiaľ na ňom spúšťať správcu balíkov Redoxu a podobné nástroje. Pokazený systém tak možno opraviť bez preinštalovania, čo je základná požiadavka pre každý operačný systém, ktorý chce bežať na skutočnom hardvéri.

## Ďalšie zmeny v novembri

Správa uvádza aj výrazne lepší výkon volania POSIX poll, na ktoré sa spolieha veľa sieťových a udalosťami riadených programov. Opravené boli zablokovania jadra (deadlocky), základné nástroje uutils, teda prepis GNU coreutils do Rustu, sa aktualizovali na verziu 0.13 a systém dostal počiatočnú vyrovnávaciu pamäť DNS a podporu výpisov pri páde (crash dump). Zhrnutie portálu Phoronix neuvádza výsledky meraní zrýchlenia volania poll.

Redox má za sebou rušný rok. Predchádzajúce mesačné správy priniesli spúšťanie programov v jazyku Go, port editora obrázkov GIMP, rozhranie podobné io_uring, podporu NUMA a vylepšenia pre beh na skutočnom hardvéri. V júni projekt získal grant z fondu NGI Zero Commons a od NLnet na podporu behu Redoxu vo virtuálnych strojoch, s cieľom využiť ho ako webový server a prostredie pre mikroslužby v kontajneroch Rust-VMM alebo QEMU.

## Čo to znamená pre vás

Redox je stále experimentálny systém a na pracovnom počítači Linux nenahradí. Pre vývojárov, ktorých zaujíma systémové programovanie v Ruste a alternatívne operačné systémy, je však podpora Waylandu praktickým míľnikom: otvára cestu existujúcim grafickým aplikáciám bez toho, aby každú z nich bolo nutné osobitne portovať na Orbital. Úplný zoznam zmien aj prispievateľov je v príspevku na stránke redox-os.org.

Zdroj: [Phoronix](https://www.phoronix.com/news/Redox-OS-November-2026), [Phoronix, júnová správa](https://www.phoronix.com/news/Redox-OS-June-2026), [Redox OS](https://www.redox-os.org/news/this-month-261130/)
