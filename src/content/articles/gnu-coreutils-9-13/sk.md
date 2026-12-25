---
title: "GNU Coreutils 9.13 počíta znaky až 14-krát rýchlejšie a opravuje bezpečnostné chyby"
description: "Zrýchlili sa príkazy wc, cut a tee, pribudla asi stovka opráv a skončili archívy gzip. Vydanie obsahuje 450 zmien od 25 ľudí."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, open-source, linux]
date: 2026-12-25 07:03
image: /articles/gnu-coreutils-9-13/share-sk.jpg
---

Vyšla nová verzia základných nástrojov príkazového riadka, ktoré používa väčšina linuxových systémov. GNU Coreutils 9.13 je dostupný od 23. decembra a prináša rýchlejšie spracovanie textu aj dlhý zoznam opráv vrátane bezpečnostných. V konferencii GNU ho oznamuje správca projektu Pádraig Brady.

Balík Coreutils obsahuje každodenné príkazy ako `cat`, `cp`, `mv` či `sort`. Skripty, servery a kontajnery ich volajú neustále, takže aj malá zmena sa dostane na veľké množstvo systémov. Nová verzia vznikala 14 týždňov a tvorí ju 450 zmien od 25 ľudí.

## Ktoré príkazy sú rýchlejšie

Podľa oznámenia:

- `wc -m`, ktorý počíta znaky, je pri texte ASCII 14-krát a pri UTF-8 7-krát rýchlejší
- `cut -c` je pri texte UTF-8 10-krát rýchlejší
- `tee` má až 1,6-násobnú priepustnosť
- `basenc --base58` je 20-krát rýchlejší, ak bol zostavený bez knižnice libgmp
- `cat` sa pri malých súboroch vyhýba veľkým alokáciám pamäte v jadre

Zrýchlenie platí pre uvedené voľby a pocítite ho najmä pri spracovaní veľkých textových súborov.

## Opravy bezpečnosti a spoľahlivosti

Poznámky k vydaniu uvádzajú približne sto opráv. Viaceré sa týkajú bezpečnosti:

- Príkaz `chroot --userspec` mohol priradiť skupiny iného používateľa alebo čítať už uvoľnenú pamäť.
- Príkaz `sort --compress-program` mohol spustiť program z aktuálneho priečinka, ak nebola nastavená premenná PATH. To už neplatí.
- V nástrojoch `install`, `mktemp`, `shred`, `ln` a ďalších boli odstránené chyby súbehu.

Verzia spojená do jediného súboru už neumožňuje, aby overený volajúci odovzdal parametre prihlasovaciemu shellu. Zmizli aj bežné chyby, napríklad nekonečné cykly v `seq` a nesprávne počítanie viacbajtových znakov vo `wc`.

## Nové voľby a zmeny správania

Príkaz `timeout` získal tichý režim `-q`. Pri `env` a `printenv` sa dá cez `--quoting-style` určiť, ako sa majú hodnoty uzatvárať do úvodzoviek. Príkazy `cp -i` a `mv -i` už nehlásia chybu, keď používateľ odmietne prepísať súbor. Význam to môže mať pre skripty, ktoré kontrolujú návratový kód.

Kto sťahuje zdrojový kód, všimne si ďalšiu zmenu. Archívy vo formáte gzip sa už nezverejňujú, projekt ponúka súbory `.tar.xz` a `.tar.zst`.

## Čo to znamená pre vašu firmu

Väčšina firiem neinštaluje Coreutils ručne. Nová verzia príde prostredníctvom linuxových distribúcií a termín závisí od každej z nich. Stačí inštalovať bežné aktualizácie systému.

Ak váš tím udržiava vlastné obrazy kontajnerov alebo zostavovacie skripty, pred prechodom overte dve veci. Skripty, ktoré sťahujú zdrojový archív `.tar.gz`, pri tejto verzii prestanú fungovať. Skripty závislé od návratového kódu `cp -i` alebo `mv -i` treba znova otestovať.

Zdroje: [Phoronix](https://www.phoronix.com/news/GNU-Coreutils-9.13), [GNU](https://lists.gnu.org/archive/html/info-gnu/2026-12/msg00009.html)
