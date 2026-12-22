---
title: "darktable 5.8 prináša na Wayland široký gamut a HDR, pridáva aj server pre AI asistentov"
description: "Otvorený editor fotografií RAW zobrazí v Linuxe HDR a široký farebný gamut, pridáva mapovanie tónov v štýle analógového filmu a server MCP."
cover: "/images/library/lib-creative-photographer/cover.webp"
coverAlt: "Fotograf s fotoaparátom na statíve"
coverCredit: "Foto: ShenandoahNPS / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Photographer_with_Camera_and_Tripod_(51832409816).jpg"
tags: [it-správy, creative-tools, open-source, fotografia]
date: 2026-12-22 07:20
image: /articles/darktable-5-8-released/share-sk.jpg
---

Vyšiel darktable 5.8, nová verzia otvoreného editora fotografií RAW. Hlavnou novinkou je zobrazenie širokého farebného gamutu a HDR na linuxových pracovných plochách s Waylandom. O vydaní informuje Phoronix 21. decembra. Aktualizácia obsahuje aj nové mapovanie tónov, ktoré napodobňuje analógový film, a serverový program, cez ktorý môžu s aplikáciou pracovať AI asistenti.

## HDR a široký gamut na Waylande

Obrazovky so širokým gamutom zobrazujú sýtejšie farby než bežné monitory sRGB a HDR pridáva väčší rozsah jasu. Aplikácia pritom musí pracovnej ploche oznámiť, v akom farebnom priestore je jej obraz. Na Waylande na to slúži protokol color-management-v1 a darktable 5.8 ho podporuje priamo.

Súčasťou práce bolo prepracovanie celého zobrazovacieho reťazca programu. Vývojári v žiadosti o začlenenie píšu: „Prvým natívnym backendom je Wayland color-management-v1, ktorý prináša vyjednávanie širokého gamutu a HDR.“

Za dôležitejší považujú iný výsledok. Náhľad, presnejšie kontrolný nátlačok, by sa „mal teraz vždy zhodovať s exportom“. Pre fotografov to znamená, že obraz skontrolovaný na obrazovke a exportovaný súbor by sa už nemali líšiť.

Potrebujete na to tri veci: aktuálne linuxové prostredie, kompozitor s podporou správy farieb vo Waylande a obrazovku, ktorá väčší rozsah dokáže zobraziť.

## Obchádzky do príchodu GTK4

Rozhranie programu darktable stále stojí na GTK3, staršej verzii tejto sady nástrojov. Vývojári svoj názor na ňu neskrývajú a spomínajú „niekoľko škaredých obchádzok“ v kóde. Očakávajú, že po prechode na GTK4 sa zložitosť zníži. Termín článok na Phoronixe neuvádza.

## Filmový vzhľad a server MCP

Nové mapovanie tónov simuluje analógový film. Mapovanie tónov je krok, ktorý veľký rozsah jasu zachytený snímačom fotoaparátu prispôsobí tomu, čo dokáže podať obrazovka alebo výtlačok. Výrazne preto ovplyvňuje charakter fotografie.

Druhou novinkou je samostatný program darktable-mcp. MCP (Model Context Protocol) je otvorený štandard, vďaka ktorému môžu modely AI používať externé nástroje a údaje. Server umožňuje zapojiť jazykový model do pracovných postupov v darktable. Ktoré operácie sú dostupné, Phoronix neuvádza.

Vydanie vylepšuje aj existujúce moduly a viaceré časti používateľského rozhrania. Úplný zoznam je v poznámkach k vydaniu na GitHube.

## Čo to znamená pre vás

Ak upravujete fotografie v Linuxe na monitore so širokým gamutom alebo HDR, túto verziu sa oplatí vyskúšať. Skôr než na ňu prenesiete každodennú prácu, porovnajte niekoľko exportovaných súborov s náhľadom. Ako pri každej väčšej aktualizácii si najprv zálohujte knižnicu a nastavenia, pretože staršia verzia ich neskôr nemusí vedieť otvoriť. Ak nástroje AI nepoužívate, server MCP si nemusíte všímať, keďže ide o samostatný program.

Zdroj: [Phoronix](https://www.phoronix.com/news/Darktable-5.8-Released)
