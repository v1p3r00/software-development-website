---
title: "Darling už na Linuxe spúšťa MacPaint 1.0, klasické aplikácie Mac OS a staré hry pre Mac"
description: "Open source projekt Darling pridal podporu PowerPC a 68k, aplikácie ARM64 na x86-64 a nočné zostavenia, prácu urýchľujú aj jazykové modely."
cover: "/images/library/lib-retro-computer/cover.webp"
coverAlt: "Zbierka 8-bitových domácich počítačov z 80. rokov"
coverCredit: "Foto: Simon Inns / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Acorn_8-bit_microcomputers.jpg"
tags: [it-správy, linux, open source, kompatibilita]
date: 2026-12-21 07:19
image: /articles/darling-old-macos-games-linux/share-sk.jpg
---

Darling, open source projekt na spúšťanie neupraveného softvéru pre macOS na Linuxe, výrazne rozšíril, čo dokáže spustiť. Vývojári v dvoch decembrových príspevkoch na blogu, z 3. a 18. decembra, ukázali pod Linuxom Steam, VLC, Age of Empires II aj program MacPaint 1.0 od Apple z roku 1984. Phoronix pokrok zhrnul v nedeľu 20. decembra a uvádza, že projektu v poslednom čase pomáha zrýchliť vývoj aj využívanie nástrojov AI.

Darling existuje približne desať rokov a funguje na podobnom princípe ako Wine, ktoré robí to isté pre programy z Windows. Väčšinu času postupoval pomaly, pretože macOS má obrovské množstvo systémových frameworkov, ktoré treba znovu napísať.

## Od Steamu po System 1

Príspevok z 3. decembra uvádza, že už fungujú verzie Steamu a VLC pre macOS, ako aj Cuphead a Age of Empires II. Phoronix pripomína, že Steam aj VLC majú dobré natívne verzie pre Linux, takže priamy prínos je malý. Práca na Steame je však užitočným testom pre softvér pre macOS postavený na Chromium Embedded Framework. Darling má teraz aj vlastný Finder a Predvoľby systému a jeho zostavenie obsahuje WebKit od Apple. Phoronix dodáva, že funguje aj správca dokumentov DEVONthink.

Príspevok z 18. decembra siaha oveľa hlbšie do minulosti. Darling podľa vývojárov spúšťa klasické aplikácie Mac OS „od System 1 po Mac OS 9“. Na to pridali JIT kompilátor pre PowerPC založený na emulátore Dolphin a podporu spustiteľných súborov 68k, zmiešaných PowerPC a 68k aj starších súborov spred formátu CFM. Príspevok vysvetľuje, že rozhrania Carbon, ktoré už boli napísané pre staré hry na Intel Macoch, sú často tie isté, aké volajú aplikácie pre Mac OS 9, a to tento krok umožnilo.

Na snímkach obrazovky je okrem MacPaint 1.0 aj niekoľko demoverzií hier, napríklad Star Wars: Dark Forces, Oh No! More Lemmings, Firefall Arcade, Souls in the System a WaterRace. Darling obsahuje aj pôvodnú aplikáciu Chess od Apple, ktorej zdrojový kód Apple zverejnil ako open source.

## ARM64, Raspberry Pi a Xcode

Darling integroval verziu rekompilátora Dynarmic, takže programy pre Mac s ARM64 môžu bežať na linuxových počítačoch x86-64. Vývojári upozorňujú, že táto časť zatiaľ nie je dôkladne otestovaná. Podľa Phoronixu projekt skúma aj FEX na spúšťanie aplikácií x86 na strojoch ARM64. Verzia Darling pre ARM64 už podporuje ARMv8.0 a novšie, čo pokrýva Raspberry Pi 3 a novšie dosky.

Medzi ďalšie novinky patria nočné zostavenia a to, že hostiteľský Linux už nepotrebuje 32-bitové knižnice x86. Vývojári uvádzajú, že Xcode 26.3 už otvára projekty a zostaví malý nástroj príkazového riadka vo Swifte. Čas studeného štartu klesol z 52,4 sekundy na 17,6 sekundy a v lokálnom zostavení s optimalizovanými knižnicami na 13,8 sekundy.

K AI decembrový príspevok uvádza, že prístup k jazykovým modelom pre projekt sponzoruje firma Total Hardware Domination. Vývojári hovoria, že darované licencie na LLM sú pre nich najužitočnejšou formou podpory.

## Čo to znamená pre vás

- Darling je stále experimentálny. Počítajte s chybami a každú dôležitú aplikáciu si vyskúšajte, skôr než sa na ňu spoľahnete.
- Fanúšikovia raného softvéru pre Mac získavajú nový spôsob, ako spúšťať klasické programy na linuxovom počítači bez nastavovania samostatného emulátora.
- Vývojári by mali sledovať prácu na Xcode. Zostavovanie a testovanie softvéru pre Apple na Linuxe by bolo užitočné, no od bežného používania je to ešte ďaleko.

Zdroj: [Phoronix](https://www.phoronix.com/news/Darling-Old-macOS-Games-Linux), [Blog Darling, 18. december](https://blog.darlinghq.org/2026/12/18/classic-mac-os-applications), [Blog Darling, 3. december](https://blog.darlinghq.org/2026/12/03/steam-webkit-and-the-road-to-mac-os-9)
