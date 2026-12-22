---
title: "Linux 7.5 vypíše veľké adresáre o 8 až 21 percent rýchlejšie"
description: "Do jadra pribudla séria zmien, ktorá zrýchľuje čítanie adresárov. Na Btrfs jedna z nich pri 200 000 položkách ušetrí tretinu času."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, open-source, výkon]
date: 2026-12-22 07:11
image: /articles/linux-7-5-faster-directory-listing/share-sk.jpg
---

Linux 7.5 bude potrebovať citeľne menej času na vypísanie obsahu veľkých adresárov. Do pripravovanej verzie pribudla séria zmien v kóde, ktorý číta adresáre, a pri adresároch s mnohými súbormi prináša zrýchlenie o 8 až 21 percent. Phoronix o tom informuje 21. decembra, deň po vydaní Linuxu 7.4, keď už prichádzali prvé zmeny pre ďalšiu verziu.

## Čo sa zrýchli

Keď chce program ako ls, správca súborov alebo zálohovací nástroj zistiť, čo je v adresári, vyžiada si položky od jadra. Táto operácia sa volá readdir. Nový kód ju zrýchľuje vo virtuálnom súborovom systéme, teda v spoločnej vrstve nad jednotlivými súborovými systémami. Z tej istej zmeny tak môžu ťažiť rôzne súborové systémy.

Opis začlenenej série hovorí: „Výpis veľkých adresárov je s touto sériou o 8-21 % rýchlejší a adresára so 100 položkami o 15 %.“ Pri prázdnom adresári zostáva rýchlosť približne rovnaká.

## Z čoho sa zrýchlenie skladá

K výsledku prispieva niekoľko menších krokov:

- **Jedna kontrola názvov:** jadro musí overiť, že žiadny názov súboru neobsahuje lomku. Doteraz prechádzalo každý názov dvakrát, najprv pri kontrole a potom pri kopírovaní. Teraz robí oboje naraz, čo samo osebe ušetrí 6 až 14 percent času.
- **Väčšie dávky:** volanie, ktoré odovzdáva položky adresára programom, sa už neobmedzuje na veľkosť jednej pamäťovej stránky.
- **Menej čakania:** súborové systémy sa dozvedia, kedy sa prijímajúci kód určite neuspí. Na Btrfs to pri adresári s 200 000 položkami skrátilo čas o 33 percent.
- **Kopírovanie naraz:** kód, ktorého autorom je Linus Torvalds, kopíruje položky adresára z vyrovnávacej pamäte v jadre.

## Kedy to príde

Zmeny sú súčasťou väčšieho balíka úprav virtuálneho súborového systému pre Linux 7.5. Obdobie, keď jadro prijíma nové funkcie, sa práve začalo. Nasleduje niekoľko týždňov testovacích verzií, počas ktorých sa ešte môžu objaviť chyby a jednotlivé zmeny sa môžu stiahnuť.

Jeden cyklus jadra zvyčajne trvá deväť až desať týždňov. Ak počítame od vydania Linuxu 7.4 dňa 20. decembra, finálna verzia 7.5 by mohla vyjsť koncom februára alebo začiatkom marca 2027. Ide o odhad, oznámený termín neexistuje.

## Čo to znamená pre vás

V bežnom domovskom priečinku rozdiel sotva postrehnete, pretože výpis aj doteraz trval zlomok sekundy. Viac zaváži tam, kde sú v adresári desaťtisíce súborov. Typicky ide o poštové servery, archívy fotografií, zostavovacie servery a zálohovanie, ktoré prechádza celé stromy adresárov.

Čísla sa týkajú iba čítania adresára. Ak program každý súbor aj otvára alebo zisťuje jeho veľkosť a dátum, táto časť práce trvá rovnako dlho ako predtým. Nič nemusíte nastavovať, zrýchlenie príde s novým jadrom.

Zdroj: [Phoronix](https://www.phoronix.com/news/Linux-7.5-Listing-Big-Directory)
