---
title: "Neo98 spúšťa programy z Windows 98 na Macoch s čipmi Apple bez virtuálneho počítača"
description: "Bezplatný projekt Andreasa Horvatha nahrádza DOS a jadro Windows 98 vlastným kódom. Potrebujete pôvodné inštalačné CD a produktový kľúč."
cover: "/images/library/lib-retro-computer/cover.webp"
coverAlt: "Zbierka 8-bitových domácich počítačov z 80. rokov"
coverCredit: "Foto: Simon Inns / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Acorn_8-bit_microcomputers.jpg"
tags: [it-správy, software, retro]
date: 2026-12-30 07:28
image: /articles/neo98-windows-98-apple-silicon/share-sk.jpg
---

Neo98, bezplatný projekt Andreasa Horvatha, spúšťa Windows 98 a jeho programy na Macoch s čipmi Apple a tiež na počítačoch s Linuxom. Predstavil ho 29. decembra 2026 web Hackaday. Nenapodobňuje celý starý počítač. Nahrádza spodné vrstvy Windows 98 a ich prácu odovzdáva dnešnému operačnému systému.

## Čo sa vymenilo

Windows 98 vznikol len pre procesory x86, teda pre rodinu čipov v bežných PC, a stál na systéme DOS. Horvathovým cieľom bolo spustiť ho čo najpriamejšie na MacBooku, ktorý má čip ARM.

Projekt preto vynecháva DOS, pôvodné súbory `KERNEL32` a `USER32.DLL` aj grafickú vrstvu GDI. Vlastný kód ponúka programom rovnaké funkcie a volania posiela systému macOS alebo Linuxu. Viditeľné časti, napríklad Prieskumník, ponuka Štart a dialógové okná, pochádzajú z vlastného CD používateľa.

Na Macu sa inštrukcie x86 prekladajú na ARM počas behu programu. Na 64-bitovom počítači s Linuxom ich vykonáva priamo procesor.

## Čím sa líši od podobných nástrojov

Programy 86Box, PCem a UTM napodobňujú alebo virtualizujú celé PC. Wine ide opačnou cestou a funkcie Windows píše nanovo bez samotného systému. Neo98 je medzi nimi, pod skutočnú pracovnú plochu Windows 98 dáva nový základ.

## Čo dokáže

- Každý starý program môže mať na ploche Macu vlastné okno, prípadne celá plocha Windows 98 vyplní obrazovku.
- Podporuje 3D hry, ktoré používajú Direct3D 5 až 9, DirectDraw, OpenGL alebo 3dfx Glide.
- Hry pre DOS bežia cez DOSBox Pure.
- Medzi starými a novými programami funguje kopírovanie a vkladanie a ktorýkoľvek priečinok sa môže zobraziť ako disk D.
- Programy pre Windows majú prístup k zvuku, herným ovládačom a internetu.

Podľa stránky projektu sa testuje na herných ukážkach a sharewarových programoch z konca 90. rokov a začiatku tisícročia. Medzi príkladmi sú StarCraft, Age of Empires, Max Payne a Midtown Madness.

## Čo potrebujete

- Mac s čipom M1 alebo novším a macOS 13 alebo novším, prípadne 64-bitové PC x86 s Linuxom 5.11 alebo novším.
- Obraz plnej verzie CD Windows 98 Second Edition v angličtine alebo nemčine. Aktualizačné CD nestačí.
- Produktový kľúč k tejto kópii a približne 2 GB voľného miesta.

Bez CD nefunguje nič, pretože stiahnutý balík neobsahuje žiadny softvér Microsoftu. Inštalácia na Macu trvá podľa projektu asi 20 minút.

## Obmedzenia

Dokumentácia otvorene píše, že veľa programov už funguje, ale niektoré ešte nie. Uloženie stavu hry sa nepodarí v každej situácii a nová verzia nemusí načítať staré uložené pozície. Verzia pre Linux je novšia a vyskúšalo sa na nej menej programov. Málo otestovaný je aj nemecký Windows.

Neo98 vychádza pod licenciou GPL vo verzii 2 alebo novšej a s Microsoftom nemá nič spoločné.

## Čo to znamená pre vás

Ak ešte máte staré CD aj s kľúčom, môžete si takto na dnešnom Macu spustiť hry z detstva alebo otvoriť starý formát súboru. Dôležité súbory si pred otvorením v starých programoch skopírujte. Windows 98 už nedostáva bezpečnostné aktualizácie, preto ho nepoužívajte na e-mail, bankovníctvo ani bežné prehliadanie webu.

Zdroj: [Hackaday](https://hackaday.com/2026/12/29/windows-on-arm-try-98-on-apple-silicon/), [Neo98 na GitHube](https://github.com/horvath456/neo98)
