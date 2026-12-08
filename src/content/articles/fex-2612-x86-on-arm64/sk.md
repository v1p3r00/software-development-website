---
title: "FEX 2612 zrýchľuje x86_64 hry na ARM64 Linuxe"
description: "Emulátor, ktorý používa aj Steam Frame, dostal ďalšie vylepšenia JIT."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Vývojári pracujú na notebookoch na hackathone"
coverCredit: "Foto: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-správy, linux, hry, open source]
date: 2026-12-05 13:45
---

Vyšiel FEX 2612, posledné tohtoročné vydanie otvoreného emulátora, ktorý spúšťa linuxové programy pre x86 a x86_64 na hardvéri ARM64. Phoronix o vydaní písal 5. decembra 2026. FEX sa často používa na spúšťanie hier pre Windows a Linux určených pre procesory Intel a AMD na počítačoch s ARM, zvyčajne spolu s Wine a Protonom.

## Nové inštrukcie a rýchlejší kód

Vydanie učí JIT FEX-u, teda časť, ktorá počas behu prekladá kód x86 do ARM64, niekoľko nových sád inštrukcií. Pribudli AVX-IFMA, AVX-VNNI-INT8 a AVX-VNNI-INT16. AVX-IFMA funguje len na procesoroch s SVE, škálovateľným vektorovým rozšírením ARM. Táto práca pochádza od nového prispievateľa, ktorý je na GitHube uvedený ako pthariensflame.

Poznámky k vydaniu uvádzajú jedno veľké zrýchlenie: peephole optimalizácia pre kód hašovania SHA1 prináša pri tejto záťaži takmer dvojnásobný výkon. Optimalizovaná bola aj inštrukcia PSHUFD a delenie SVE. Opravených bolo niekoľko chýb dekódovania a chyba, pri ktorej zásobník rástol bez obmedzenia.

## Lepšie pre 32-bitové hry pre Windows

Veľká časť práce sa týka WOW64, vrstvy, ktorá spúšťa 32-bitové programy pre Windows na 64-bitových systémoch. FEX tam teraz podporuje AVX a zvláda synchrónne chyby bez réžie navyše, čo podľa vývojárov pomáha 32-bitovým hrám s ochranou proti manipulácii. Súčasťou je aj oprava systémového volania a odstránenie sledovania pamäte len na rezerváciu, ktoré niektorým hrám škodilo. Na Linuxe FEX už nezaberá 8 MB 32-bitového adresného priestoru hosťa.

## Hardvér a inštalácia

FEX 2612 sprístupňuje identifikačné registre ARM64 cez CPUID, opravuje počet procesorov a pridáva podporu CPUID faultingu. Na čipe Qualcomm Snapdragon X2 Elite s jadrami Oryon používa softvérovú náhradu inštrukcie RDSEED na generovanie náhodných čísel. Opravená je aj chyba FEXRootFSFetcher pri prvom spustení, ktorá mohla hlásiť chýbajúci koreňový súborový systém, pretože konfiguráciu zapísal skôr, než existovali priečinky XDG. Používatelia Nix dostávajú flake a modul pre NixOS.

## Prečo na tom záleží

Notebooky a handheldy s ARM sú čoraz rýchlejšie, väčšina hier je však stále kompilovaná pre x86. Nástroje ako FEX túto medzeru na Linuxe zmenšujú, podobne ako Rosetta 2 na macOS a Prism na Windows. Mesačné vydania FEX-u postupne pridávajú podporu inštrukcií aj výkon a s každým sa dá na ARM hrať viac hier.

Úplný zoznam približne 60 zmien je na [stránke vydania na GitHube](https://github.com/FEX-Emu/FEX/releases/tag/FEX-2612).

Zdroj: [Phoronix](https://www.phoronix.com/news/FEX-2612-Released), 5. decembra 2026
