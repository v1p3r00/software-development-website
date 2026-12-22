---
title: "Vyšiel GNU Linux-libre 7.4, tím vyzýva na spätné inžinierstvo uzavretého firmvéru"
description: "Jadro bez uzavretých častí vyšlo len hodiny po Linuxe 7.4. Nová wiki Free the Firmware má koordinovať prácu na uzavretom firmvéri zariadení."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Detail elektronickej dosky plošných spojov"
coverCredit: "Foto: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-správy, linux, open-source, reverse-engineering]
date: 2026-12-22 07:12
image: /articles/linux-libre-7-4-free-the-firmware/share-sk.jpg
---

Projekt GNU Linux-libre vydal 20. decembra verziu 7.4-gnu, len niekoľko hodín po bežnom jadre Linux 7.4. Spolu s ňou tím oznámil novú iniciatívu Free the Firmware. Chce spojiť ľudí, ktorí dokážu spätným inžinierstvom rozobrať uzavretý firmvér potrebný na fungovanie mnohých zariadení.

## Čo Linux-libre odstraňuje

Linux-libre je verzia linuxového jadra pre ľudí, ktorí chcú používať iba slobodný softvér. Tím z neho odstraňuje uzavretý mikrokód a firmvér, ďalšie binárne dáta ukryté v zdrojovom kóde aj možnosť načítať moduly jadra, ktoré nie sú slobodné.

Podľa Phoronixu tentoraz odpadlo čistenie troch ovládačov, pretože z Linuxu 7.4 zmizli samotné ovládače. Ide o sériový ovládač Moxa Intellio, adaptér VUB300 na pripojenie kariet SD cez USB a ovládač Wi-Fi Realtek RTL8723BS.

Pribudla aj nová práca. Odkazy na súbory firmvéru bolo treba odstrániť z nových ovládačov Realtek RTL8723B a Qualcomm Bluetooth. Jeden nový ovládač obsahoval spustiteľný kód zamaskovaný ako polia čísel. Pravidlá čistenia sa zmenili aj pri mnohých existujúcich ovládačoch, napríklad AMDGPU, Adreno, Wi-Fi od Intelu a Realteku a Bluetooth od Intelu a MediaTeku.

## Wiki na oslobodzovanie firmvéru

Oznámenie opisuje freethefirmware.org ako „úplne novú wiki na koordináciu spätného inžinierstva a oslobodzovania firmvéru v celej komunite“. Prvým krokom je zostaviť zoznam firmvéru, ktorému sa oplatí venovať, a tím priznáva, že zoznam „je určite neúplný“.

Podľa autorov nestačí, že binárny súbor má voľnú licenciu. „Licencia nepovie všetko, bez zdrojového kódu program nie je slobodný,“ uvádza sa v oznámení.

Ako príklad nedávneho pokroku spomína oslobodený firmvér čipu Wi-Fi vt6656. Správa o ňom je z novembra 2026.

## Kto môže pomôcť

Projekt hľadá tri skupiny dobrovoľníkov:

- ľudí, ktorí navrhnú firmvér do zoznamu
- ľudí, ktorí vedia pracovať s disassemblerom alebo dekompilátorom
- ľudí, ktorí poznajú hardvér a pomôžu pomenovať a zdokumentovať jeho časti

Záujemcovia si majú pozrieť zoznam na wiki. Otázky môžu posielať do mailing listu linux-libre alebo na kanál #gnu-linux-libre v sieti Libera Chat. O financovaní ani termínoch oznámenie nehovorí.

## Čo to znamená pre vás

Linux-libre má svoju praktickú cenu. Aj Phoronix pripomína, že niektorý hardvér bez uzavretého firmvéru jednoducho nefunguje, typickým príkladom sú Wi-Fi a grafika. Ak ho chcete vyskúšať, najprv si overte, či sú vaše zariadenia podporované.

Nová wiki môže byť užitočná aj mimo tejto skupiny. Zdokumentovaný otvorený firmvér sa dá opravovať a kontrolovať aj po tom, čo výrobca ukončí podporu. To je dôležité aj pre ľudí, ktorí na staršom hardvéri používajú bežnú distribúciu.

Zdroj: [Phoronix](https://www.phoronix.com/news/GNU-Linux-Libre-7.4-gnu), [GNU Linux-libre](https://lists.gnu.org/archive/html/info-gnu/2026-12/msg00006.html)
