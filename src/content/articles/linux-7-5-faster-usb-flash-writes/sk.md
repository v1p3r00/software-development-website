---
title: "Linux 7.5 bude na lacné USB kľúče s FAT32 zapisovať dva až trikrát rýchlejšie"
description: "Malá oprava zabráni tomu, aby dve časti jadra zapisovali ten istý súbor naraz. V teste rýchlosť stúpla zo 6,8 až 9,1 MB/s na 17,2 až 18,0 MB/s."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, storage]
date: 2026-12-23 07:18
image: /articles/linux-7-5-faster-usb-flash-writes/share-sk.jpg
---

Kopírovanie súborov na lacný USB kľúč bude s Linuxom 7.5 oveľa rýchlejšie. Do pripravovaného jadra pribudla oprava, ktorá na niektorých lacných kľúčoch USB 3.0 so súborovým systémom FAT32 zrýchľuje zápis dva až trikrát. Phoronix o nej informoval 21. decembra. Pri drahších a rýchlejších kľúčoch sa nič nemení.

## Čo ukázal test

Opis opravy uvádza jedno meranie. Súbor s veľkosťou 3 GiB sa kopíroval na kľúč PNY USB 3 s testovacím jadrom 7.4-rc6:

- **pred opravou:** 6,8 až 9,1 MB/s
- **po oprave:** 17,2 až 18,0 MB/s

Pri takej rýchlosti trvá kopírovanie asi tri minúty, predtým to bolo približne šesť až osem minút. Priemerná veľkosť jednej požiadavky na zápis stúpla z 293 KB na 984 KB. Jednoduché flash disky spravidla lepšie zvládajú niekoľko veľkých zápisov než množstvo malých.

Ide o jediný test s jedným kľúčom, pri iných sa výsledky môžu líšiť.

## Prečo bol zápis pomalý

Linux na stolových počítačoch zvyčajne pripája USB kľúče cez službu UDisks. Pri diskoch s FAT32 predvolene používa voľbu "flush", ktorá zapíše údaje krátko po zatvorení súboru. Znižuje sa tým riziko straty dát, ak niekto kľúč vytiahne priskoro.

Ovládač FAT v tomto režime nenastavoval vnútornú značku I_SYNC. Ten istý súbor tak mohli naraz zapisovať dve časti jadra: proces, ktorý na pozadí vyprázdňuje vyrovnávaciu pamäť, a krok, ktorý sa spúšťa pri zatvorení súboru. Veľký zápis sa rozpadol na menšie časti, ktoré si navzájom prekážali.

Oprava pridáva malú pomocnú funkciu, ktorá značku nastaví, takže naraz zapisuje iba jedna z nich. Pod opravou sú podpísaní Bryanna Marihugh a OGAWA Hirofumi, s prácou pomáhal aj jazykový model AI.

## Známa sťažnosť

Pomalé kopírovanie s touto voľbou nie je nová téma. V systéme na hlásenie chýb jadra existuje záznam o tom, že pripojenie USB kľúča s FAT a voľbou "flush" spôsobuje pomalý zápis. Zdroje neuvádzajú, či nová oprava rieši všetky prípady, ktoré sú v ňom opísané.

FAT32 sa v poslednom čase dočkal aj ďalších úprav. Phoronix písal o jeho zrýchlení v Linuxe 7.4 aj o ďalšej práci plánovanej na rok 2027.

## Kedy zmenu dostanete

Oprava bola prijatá do Linuxu 7.5, ktorého vývoj sa začal po vydaní verzie 7.4 dňa 20. decembra. Jeden cyklus jadra zvyčajne trvá deväť až desať týždňov, takže finálnu verziu možno čakať koncom februára alebo začiatkom marca 2027. Je to odhad, oficiálny dátum nie je známy. Mnohé distribúcie prinášajú nové jadro ešte neskôr.

## Čo to znamená pre vás

Nemusíte nič nastavovať, zrýchlenie príde spolu s jadrom. Najviac pomôže, ak na lacné kľúče často kopírujete veľké súbory, napríklad videá do televízora alebo inštalačné súbory.

Dovtedy buďte trpezliví, aj keď ukazovateľ priebehu už vyzerá dokončený. Vždy použite bezpečné odobratie a pred vytiahnutím kľúča počkajte na potvrdenie. Ak pravidelne prenášate veľa údajov, rýchlejší kľúč alebo externý SSD disk stále pomôže viac než aktualizácia softvéru. FAT32 navyše neuloží súbor s veľkosťou 4 GB a viac, na dlhé videá je preto vhodnejší exFAT.

Zdroje: [Phoronix](https://www.phoronix.com/news/Linux-Faster-Writes-Cheap-Flash), [Kernel.org Bugzilla](https://bugzilla.kernel.org/show_bug.cgi?id=198605)
