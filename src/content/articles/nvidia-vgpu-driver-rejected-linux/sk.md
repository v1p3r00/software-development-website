---
title: "Linuxové jadro neprijme ovládač na zdieľanie GPU Nvidia medzi virtuálnymi počítačmi"
description: "Alexandre Courbot z Nvidie návrh VGSP definitívne odmieta. Kód podľa tohto názoru patrí do používateľského priestoru, kde už existuje prvý prototyp."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Nálepky a odznaky o Linuxe a slobodnom softvéri na stole"
coverCredit: "Foto: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-správy, linux, nvidia, virtualization]
date: 2026-12-27 07:03
image: /articles/nvidia-vgpu-driver-rejected-linux/share-sk.jpg
---

Navrhovaný ovládač, vďaka ktorému by viac virtuálnych počítačov zdieľalo jednu grafickú kartu Nvidia, sa do hlavného linuxového jadra nedostane. Alexandre Courbot z Nvidie návrh rázne a definitívne odmieta, napísal 24. decembra Phoronix. Vývojári jadra takéto formálne odmietnutie označujú ako NACK.

Návrh predkladá Arthur Rasmusson vo forme RFC. Vývojári takto zbierajú názory skôr, než požiadajú o začlenenie kódu.

## Čo mal ovládač robiť

Ovládač sa volá VGSP. Viacerým hosťovským systémom Linux a Windows mal umožniť používať tú istú fyzickú kartu Nvidia. Bežali by pod KVM, teda virtualizáciou vstavanou v Linuxe. Podpora sa mala týkať generácie Turing a všetkých novších kariet.

Hosťovské systémy by nepotrebovali špeciálny softvér. Fungovali by v nich bežné ovládače Nvidia bez úprav. Hostiteľ by napodobňoval rozhranie, ktoré tieto ovládače očakávajú od GSP. To je malý procesor na moderných kartách Nvidia, ktorý vykonáva veľkú časť riadenia.

Kód súvisí s projektom Open-IOV, ktorý v decembri zverejnil predbežné vydanie 1.0. Projekt chce umožniť zdieľanie GPU bez samostatne licencovaného softvéru vGPU od Nvidie.

## Dôvod odmietnutia

Námietka sa týka miesta, kde má kód bežať. Emulácia podľa Courbota patrí do používateľského priestoru, kde bežia obyčajné programy, a nie do jadra.

Má to praktické dôsledky. Chyba v kóde jadra môže zhodiť celý počítač a všetko, čo sa do jadra prijme, treba roky udržiavať. Program v používateľskom priestore sa dá aktualizovať a reštartovať samostatne.

Courbot pracuje pre Nvidiu, ktorá predáva licencované riešenie. Je dobré o tom vedieť, no dôvod, ktorý uvádza Phoronix, je technický. Licenčný argument článok nespomína.

## Iná cesta má prvý prototyp

V diskusii sa objavil aj iný prístup. Prototyp Caraxes, napísaný v jazyku Rust s pomocou nástrojov AI, robí túto prácu mimo jadra cez knižnicu vfio-user-rs. Ide o skorý pokus a ani Phoronix ho neopisuje ako hotovú náhradu.

## Čo bude ďalej

Odmietnutie platí pre hlavné jadro. Otvorený kód sa môže ďalej vyvíjať samostatne, ako to doteraz robí Open-IOV. Používatelia si však potom musia moduly jadra sami zostaviť a aktualizovať a nová verzia jadra ich môže pokaziť.

## Čo to znamená pre vašu firmu

Ak ste čakali, že zdieľanie bežných kariet Nvidia bude čoskoro súčasťou štandardnej linuxovej distribúcie, neplánujte s tým. Cesta cez jadro je zatiaľ uzavretá a riešenie v používateľskom priestore je na začiatku.

V ostrej prevádzke zostáva licencovaný softvér vGPU od Nvidie alebo pridelenie celej karty jednému virtuálnemu počítaču. Otvorené projekty sa hodia do testovacieho prostredia, kde pád nespôsobí škodu. Pred širším nasadením overte stabilitu, oddelenie hosťovských systémov a licenčné podmienky ovládačov Nvidia.

Zdroje: [Phoronix](https://www.phoronix.com/news/Mediated-vGPU-Driver-No), [Phoronix (Open-IOV)](https://www.phoronix.com/news/Open-IOV-1.0-Pre-Release)
