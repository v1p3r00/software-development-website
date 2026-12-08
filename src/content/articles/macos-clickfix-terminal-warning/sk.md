---
title: "macOS Tahoe 26.4 varuje pred rizikovými príkazmi v Termináli"
description: "Apple funkciu mieri proti útokom ClickFix."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Detail elektronickej dosky plošných spojov"
coverCredit: "Foto: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-správy, bezpečnosť, Apple, phishing]
date: 2026-03-31 15:45
---

Apple pridal do Terminálu v macOS Tahoe 26.4 upozornenie, ktoré dokáže zablokovať vložené príkazy, ak vyzerajú nebezpečne. Funkcia sa zameriava na útoky ClickFix, trik sociálneho inžinierstva, pri ktorom obete presvedčia, aby škodlivé príkazy samy vložili a spustili. Help Net Security o zmene informoval 31. marca 2026, keď používatelia zdieľali snímky obrazovky na Reddite a sieti X.

## Čo používatelia vidia

Keď Terminál zistí podozrivé vloženie, zobrazí správu, že ide o možný malvér a vloženie bolo zablokované, a zároveň upokojí, že Mac nebol poškodený. Apple o funkcii nezverejnil dokument podpory, takže nie je jasné, ako kontrola funguje ani ktoré príkazy ju spúšťajú. Niektorí používatelia uvádzajú, že neoznačí všetko, čo sa skopíruje z internetu.

## Ako ClickFix funguje

ClickFix dostal názov podľa falošných výziev „Fix It“ (oprav to). Objavia sa, keď niekto číta webovú stránku alebo dokument či sa pripája na online stretnutie, a tvrdia, že niečo nefunguje. Na opravu má obeť skopírovať príkaz a spustiť ho, vo Windows často v PowerShelli, na Macu v Termináli. Príkaz stiahne malvér. Keďže ho používateľ spúšťa ručne, obíde mnohé kontroly, ktoré prehliadače robia pri stiahnutých súboroch.

Varianty maskujú rovnaké kroky ako overenie, že ide o človeka, CAPTCHA alebo bezpečnostnú aktualizáciu. Technika vznikla vo Windows a odvtedy bola prispôsobená pre macOS, kde ju útočníci využívajú na inštaláciu programov, ktoré kradnú heslá, dáta z prehliadačov a kryptopeňaženky.

## Rýchlo rastúca hrozba

Bezpečnostná firma ESET uviedla, že útoky ClickFix v prvej polovici roka 2025 vzrástli o viac ako 500 percent a stali sa po phishingu druhým najčastejším spôsobom útoku. Trik funguje, pretože z obete urobí inštalátora: nepotrebuje zraniteľnosť, len presvedčivé pokyny.

## Prečo na tom záleží

Terminál väčšina používateľov Macu otvára len zriedka, takže náhla výzva niečo doň vložiť je varovným signálom, ktorý sa útočníci snažia zakryť. Vstavané upozornenie v okamihu vloženia pridáva prekážku presne tam, kde útok závisí od používateľa. Nezastaví každý prípad, najmä ak útočníci upravia príkazy tak, aby sa vyhli odhaleniu, ale zvyšuje náklady jednej z najbežnejších súčasných techník.

Najjednoduchšia rada zostáva rovnaká: žiadna legitímna webová stránka, nástroj na stretnutia ani CAPTCHA od vás nechce, aby ste kopírovali príkaz do Terminálu alebo PowerShellu.
Písali o tom aj: [správa ESET o ClickFix na Help Net Security](https://www.helpnetsecurity.com/2025/06/26/clickfix-attacks-fakecaptcha-eset-report/)

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/03/31/apple-macos-clickfix-attacks-terminal-warning/), 31. marca 2026
