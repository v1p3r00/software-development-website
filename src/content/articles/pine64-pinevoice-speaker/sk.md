---
title: "Pine64 uviedol inteligentný reproduktor s RISC-V za 50 dolárov pre Home Assistant"
description: "PineVoice používa čip Bouffalo Lab BL606P s Wi-Fi, Bluetooth 5.0 a Zigbee."
cover: "/images/library/lib-hw-laptop-2/cover.webp"
coverAlt: "Notebook otvorený na servis"
coverCredit: "Foto: Solutionservice21 / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Laptop_open_servicing.jpg"
tags: [it-správy, hardvér, open source, gadgety]
date: 2026-06-24 17:45
---

Pine64 uviedol PineVoice, inteligentný reproduktor za 49,99 dolára postavený na čipe RISC-V a určený pre vlastné inštalácie Home Assistant. OMG! Ubuntu 24. júna 2026 informoval, že zariadenie, predtým známe ako PineVox, sa už predáva v obchode Pine64.

## Hardvér

PineVoice beží na systéme na čipe Bouffalo Lab BL606P s architektúrou RISC-V a so vstavaným Wi-Fi, Bluetooth 5.0 a Zigbee. Má 32 MiB pSRAM, 16 MiB flash pamäte a 128 KiB ROM. Zvuk zabezpečuje pole dvoch mikrofónov a reproduktor, rozpoznávanie aktivačného slova môže prebiehať lokálne.

Tlačidlá navrchu ovládajú stlmenie, pri ktorom LED ukazuje vypnuté mikrofóny, ďalej spustenie a zastavenie a hlasitosť. V balení je kábel USB a stručný návod, zariadenie má 30-dňovú záruku.

## Softvér

Výrobný firmvér stojí na otvorenej platforme YoC od Alibaby a používa protokol Wyoming Satellite. Reproduktor tak slúži ako lokálny mikrofón a reproduktor pre server Home Assistant v tej istej sieti. Hlasové príkazy idú do vlastného systému používateľa, nie do cloudovej služby veľkej technologickej firmy. OMG! Ubuntu dodáva, že Home Assistant sa dá nainštalovať ako Snap a spúšťať na Ubuntu Core.

Má to však háčik. Podľa OMG! Ubuntu vlastný projekt Wyoming označil za zastaraný a namiesto neho odporúča Linux Voice Assistant, ktorý používa protokol ESPHome. Používatelia PineVoice tak môžu potrebovať nový firmvér, aby zostali na odporúčanej ceste.

## Skoré štádium

OMG! Ubuntu označuje PineVoice za produkt v ranom štádiu a upozorňuje, že kupujúci majú počítať so zvláštnosťami a problémami s výkonom. Budúce aktualizácie firmvéru by mali problémy postupne odstrániť. To zodpovedá bežnému prístupu Pine64: vydať hardvér skoro a pri vývoji softvéru sa spoľahnúť na komunitu.

## Cena a konkurencia

S cenou okolo 50 dolárov stojí PineVoice približne toľko ako bežné reproduktory, napríklad Echo Dot piatej generácie od Amazonu. Google Nest Mini, ďalší lacný konkurent, sa už nevyrába. Rozdiel je v tom, že PineVoice je určený pre ľudí, ktorí chcú hlasového asistenta prevádzkovať lokálne a neposielať nahrávky externej firme.

Technické údaje a návod na nastavenie sú na [stránke dokumentácie PineVoice](https://pine64.org/documentation/PineVoice/).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/pine64-pinevoice-riscv-smart-speaker-launch), 24. júna 2026
