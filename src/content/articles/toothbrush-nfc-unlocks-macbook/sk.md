---
title: "NFC čip z hlavice zubnej kefky odomkol MacBook"
description: "Circuit Helper prečítal a prepísal čip v hlavici Philips Sonicare čítačkou PN532 a ESP32-S3."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Detail elektronickej dosky plošných spojov"
coverCredit: "Foto: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-správy, bezpečnosť, reverzné inžinierstvo]
date: 2026-11-13 20:15
---

Kanál Circuit Helper na YouTube ukázal, ako sa dá čip NFC z hlavice elektrickej zubnej kefky Philips Sonicare použiť na odomknutie MacBooku. O triku informoval Hackaday 13. novembra 2026 v článku s podpisom Maya Posch.

https://www.youtube.com/watch?v=aq0aTRG8YTE

## Čip v každej hlavici

Hlavice Philips Sonicare obsahujú malý tag NFC, aby kefka rozpoznala, ktorá hlavica je nasadená, a sledovala, ako dlho sa používa. Podľa Hackaday ide o čip NXP NTAG213, ktorý ukladá údaje ako typ hlavice, celkový čas používania a očakávanú životnosť. Hackaday o hackovaní toho istého čipu písal už v roku 2023, keď bolo cieľom vynulovať počítadlo používania, aby kefka prestala pýtať novú hlavicu.

## Z kefky kľúč

Vo videu Circuit Helper čip číta a zapisuje čítačkou NFC PN532 pripojenou k mikrokontroléru ESP32-S3. Video ukazuje aj to, ako čip s anténou z hlavice vybrať, čo je podľa Hackaday jednoduché. Výsledkom je drobný bezplatný tag NFC, ktorý potom slúži ako kľúč na odomknutie Apple MacBooku. Článok podrobne nevysvetľuje, ako je čítačka pripojená k Macu ani aký softvér na odomknutie sa používa.

Podľa Hackaday bolo samotné odomknutie NTAG213 vyriešené už pred rokmi a ťažké bolo vymyslieť, čo s ním robiť.

## Slovo o bezpečnosti

Jednoduchý tag NFC je pohodlný, no nie silná ochrana. Základné tagy ako NTAG213 sa dajú lacným hardvérom prečítať a skopírovať, takže ktokoľvek, kto tag získa alebo ho na chvíľu prečíta, ho môže naklonovať. Ako jediný faktor by bol slabší ako dobré heslo. Na ukážku alebo pre menej rizikové počítače je to šikovný trik, citlivé počítače však potrebujú poriadne overovanie.

## Nápady čitateľov

V diskusii čitatelia navrhli použiť na to isté v Linuxe PAM, spomenuli ďalšie nástroje NFC, ktoré emulujú klávesnicu, a odkázali na vlákno vo fóre Home Assistant o tagoch Sonicare.

Písali o tom aj [článok Hackaday o kefke z roku 2023](https://hackaday.com/2023/05/27/hacking-a-smart-electric-toothbrush-to-reset-its-usage-counter/).

Zdroj: [Hackaday](https://hackaday.com/2026/11/13/using-a-toothbrushs-nfc-chip-to-unlock-a-computer/), 13. novembra 2026
