---
title: "Voice Cube je otvorený hlasový reproduktor pre Home Assistant na 3D tlač"
description: "Kocka s hranou 120 mm rozpozná aktivačné slovo priamo v zariadení a ovláda aj infračervené a 433 MHz spotrebiče. Podklady a firmvér sú verejné."
cover: "/images/library/lib-creative-audio/cover.webp"
coverAlt: "Posuvné regulátory zvukového mixážneho pultu"
coverCredit: "Foto: Lchader / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Audio_mixer_close_up.jpg"
tags: [it-správy, maker, inteligentná-domácnosť, esp32]
date: 2026-12-29 07:02
image: /articles/cube-collective-voice-speaker/share-sk.jpg
---

Florian Rossmark zverejňuje projekt Voice Cube, inteligentný reproduktor pre Home Assistant, ktorý si môžete vytlačiť na 3D tlačiarni a zložiť doma. Hackaday ho predstavuje 28. decembra 2026. Kocka s hranou 120 mm používa čip ESP32-S3 a rovnaký návrh má poslúžiť v každej miestnosti.

## Čo dokáže

Vyslovíte aktivačné slovo a kocka ho rozpozná na vlastnom čipe. Potom pošle váš hlas do bezplatného softvéru Home Assistant, ktorý beží na počítači vo vašej domácnosti. Kocka počúva a prehráva zvuk, server vyhodnotí, čo chcete. Zobudíte ju aj ťuknutím na vrch.

Mikrofón vypnete hardvérovým prepínačom a stav ukazuje červené svetlo.

V jednej krabičke sú aj ďalšie funkcie:

- **Senzory:** teplota, vlhkosť a svetlo, voliteľne aj radar, ktorý zistí, či je niekto v miestnosti.
- **Diaľkové ovládanie:** infračervený vysielač a prijímač a rádio CC1101 pre zariadenia na 433 MHz. Stránka projektu uvádza ako príklad televízor, ventilátory a vianočný stromček.
- **Svetlá:** kruh s 12 LED diódami za priesvitným vnútorným boxom, ktorý sa v tme sám stlmí.
- **Bluetooth proxy:** odovzdáva signály blízkych Bluetooth zariadení do Home Assistanta.

## Koľko práce je so stavbou

Projekt je pre ľudí, ktorí vedia spájkovať. Potrebuje vlastnú dosku plošných spojov a podľa Hackaday si dutiny pre reproduktor a mikrofón vyžadujú starostlivú prácu. Neoprénové tesnenia treba vystrihnúť ručne, šablóny sú v dokumentácii.

Tlačené diely nepotrebujú podpery. Tmavý obal môže byť z PLA alebo PETG, svietiace časti z číreho PETG. Návod radí vytlačiť najprv malú skúšku lícovania a až potom množstvo svetelných vložiek.

Firmvér stojí na ESPHome. Tvorí ho spoločný balík a malý súbor s nastavením pre každú miestnosť, takže druhá či tretia kocka by mala dať menej práce.

## Licencie a súbory

Firmvér má licenciu MIT, hardvér CERN-OHL-S 2.0 a príručka CC BY-SA 4.0. V repozitári nájdete súbory na tlač, zdroje pre OpenSCAD, súbory KiCad aj podklady na výrobu dosky. Na názov a logo projektu sa licencie nevzťahujú.

## Obmedzenia

Doska má dva varianty. Variant A s mikrofónom INMP441 je postavený a denne sa používa. Variant B s modulom ReSpeaker Lite od Seeed Studio je navrhnutý a vyrobený, ale zatiaľ neodskúšaný. Aj rýchly návod odporúča objednať A.

Stránky, z ktorých čerpáme, neuvádzajú celkovú cenu súčiastok ani merania, ako dobre kocka počuje na diaľku alebo v hluku. Súkromie závisí aj od nastavenia Home Assistanta. Ak do spracovania hlasu zapojíte cloudovú službu, vaša reč opustí domácnosť.

## Čo to znamená pre vás

Ak už Home Assistant používate a máte 3D tlačiareň, je to dobre zdokumentovaný zimný projekt. Postavte najprv jednu kocku, používajte ju niekoľko týždňov a až potom objednajte diely pre ostatné izby.

Ak chcete hlasové ovládanie bez spájkovania, rýchlejšou cestou je hotové zariadenie pre Home Assistant. Pred použitím vysielača na 433 MHz si overte miestne pravidlá a ovládajte len vlastné zariadenia.

Zdroje: [Hackaday](https://hackaday.com/2026/12/28/the-cube-collective-is-listening/), [Voice Cube na GitHube](https://github.com/rossmarkflo/voice-cube)
