---
title: "Canonical chystá tento rok viac AI v Ubuntu"
description: "Jon Seager hovorí, že uprednostnia lokálny beh a modely s otvorenými váhami."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, distribúcie, AI]
date: 2026-04-27 17:15
---

Canonical počas roka 2026 pridá do Ubuntu funkcie AI, tvrdí však, že distribúcia sa nestane produktom AI. Plány predstavilo vedenie inžinierstva Canonical (Jon Seager) v príspevku „The Future of AI in Ubuntu“ na fóre Ubuntu Discourse. OMG! Ubuntu o príspevku informoval 27. apríla 2026.

## Opatrný prístup

Podľa príspevku Canonical zvyšuje využívanie nástrojov AI cielene a podľa jasných zásad. Firma uprednostňuje lokálne spúšťanie, teda modely bežiace na počítači používateľa, a modely s otvorenými váhami, ktorých licencie zodpovedajú hodnotám Canonical. Pri rozhodovaní, čo sa do systému dostane, bude licencia dôležitejšia než samotné váhy modelu.

Canonical delí plány na dva druhy funkcií. Implicitné funkcie využívajú AI v zariadení na zlepšenie existujúcich schopností, napríklad prevodu textu na reč a reči na text pre prístupnosť. Explicitné funkcie sú nové nástroje AI, napríklad generovanie textu pri písaní dokumentov a agenty, ktoré automaticky spravujú súbory.

## Ako snapy

Funkcie budú bežať na lokálnych modeloch zabalených ako snapy. Canonical na to už pripravil základ v podobe inference snapov, ktoré obsahujú optimalizované a kvantizované verzie modelov Qwen a DeepSeek. Lokálne spúšťanie potrebuje pomerne výkonný hardvér a podľa Canonical menšie modely časom dobehnú tie väčšie.

Jeden globálny vypínač všetkej AI nebude. Podľa príspevku by bolo zložité ho vytvoriť. Keďže funkcie prídu ako samostatné snapy, používatelia ich môžu odstrániť.

Canonical chce tiež, aby Ubuntu dobre fungovalo s agentmi AI. Izolácia snapov má slúžiť ako ochranná bariéra a cieľom je, aby Ubuntu poskytovalo agentom základné stavebné prvky: analýzu len na čítanie, presne vymedzené oprávnenia a úplnú auditovateľnosť.

## Vo vnútri Canonical

Inžinierov v Canonical budú hodnotiť podľa toho, či chápu, kde nástroje AI prinášajú hodnotu, a nie podľa toho, koľko ich používajú. Podľa príspevku používanie AI len pre AI zriedka vedie k dobrému produkčnému kódu a AI zamestnancov Canonical nenahradí.

## Kedy to príde

Ďalšie podrobnosti prídu v najbližších mesiacoch. Prvá ukážka sa plánuje pre Ubuntu 26.10 s kódovým názvom Stonking Stingray, ktoré má vyjsť v októbri 2026.

OMG! Ubuntu označil postoj za uvážlivý, no chudobný na konkrétne údaje. Mnohí používatelia Linuxu sú voči funkciám AI ostražití po tom, čo ich Microsoft zabudoval do Windows 11, a open source projekty hlásia záplavu pull requestov vytvorených AI. Sľub Canonical o lokálnych modeloch a odstrániteľných snapoch na tieto obavy reaguje.

Písali o tom aj: [Ubuntu Discourse](https://discourse.ubuntu.com/t/the-future-of-ai-in-ubuntu/81130)

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/04/ubuntu-ai-features), 27. apríla 2026
