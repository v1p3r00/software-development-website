---
title: "Starý firewall FortiGate 60 spúšťa Linux aj DOOM"
description: "Matt Williams spätne analyzoval pôvodný firmvér, aby zistil, ako inicializovať prispájkovaných 128 MB RAM."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Detail elektronickej dosky plošných spojov"
coverCredit: "Foto: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-správy, bezpečnosť, reverzné inžinierstvo]
date: 2026-11-17 17:15
---

Starý firewall Fortinet FortiGate 60 z odpadkov sa v rukách Matta Williamsa zmenil na malý linuxový počítač, na ktorom beží Doom. O projekte informoval Hackaday 17. novembra 2026 v článku s podpisom Maya Posch.

## Hardvér

FortiGate 60 je hardvérový firewall a router z obdobia po roku 2000. Vnútri je základná doska VIA C3 s jednojadrovým procesorom kompatibilným s x86 na 400 MHz. Ide teda vlastne o prestrojený malý počítač. Doska má aj interné rozhranie IDE, slot na karty CompactFlash a sériový port DE-9, ktoré dávajú možnosť spustiť iný softvér a sledovať, čo sa deje.

## Ťažká časť: pamäť

Hlavnou prekážkou bola pamäť. Podľa Hackaday bolo 128 MB SDRAM prispájkovaných priamo na dosku namiesto štandardných slotov DIMM. Bežný BIOS počítača by preto nevedel, ako ju nastaviť. Jedinou stopou na správnu inicializáciu RAM bol pôvodný firmvér Fortinetu, a tak ho bolo treba spätne analyzovať, aby sa našli správne nastavenia.

## Linux a Doom

S funkčnou pamäťou a ďalším ladením firewall spustil Linux 2.4, verziu jadra z rovnakého obdobia ako hardvér. Cez ovládač framebuffer na ňom bežia aplikácie ako Doom. Obraz je zelený, pretože na konektore VGA bol zatiaľ identifikovaný len zelený pin, červený a modrý kanál ešte nie sú zapojené. Firmvér a poznámky sú zverejnené na GitHube.

## Prečo na tom záleží

Staré sieťové zariadenia sa často vyhadzujú ešte funkčné, pretože výrobca ich prestal podporovať a ich pôvodný softvér sa stal bezpečnostným rizikom. Mnohé sú vnútri obyčajné počítače. Takéto projekty im dávajú druhý život ako učebné pomôcky a ukazujú, koľko sa dá dosiahnuť starostlivou spätnou analýzou aj na hardvéri, ktorý nikdy nemal robiť nič iné. Spustenie Doomu je v hobby komunite už dlho obľúbeným dôkazom, že zariadenie sa dá prinútiť robiť čokoľvek, čo chce jeho nový majiteľ.

Písali o tom aj [Matt Williams na GitHube](https://github.com/seishuku/FortiGate_Firmware).

Zdroj: [Hackaday](https://hackaday.com/2026/11/17/custom-firmware-for-fortinet-fortigate-60-firewall-router/), 17. novembra 2026
