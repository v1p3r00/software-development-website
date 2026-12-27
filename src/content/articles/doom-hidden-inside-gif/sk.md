---
title: "GIF s hrou DOOM ukrýva malý Linux, na ktorom sa dá hra spustiť"
description: "ProgrammingAllar ukrýva DOOM a malý virtuálny počítač s Linuxom do súborov GIF a PNG. Po premenovaní obrázka na .html sa systém spustí v prehliadači."
cover: "/images/library/lib-retro-computer-2/cover.webp"
coverAlt: "Domáci počítač ZX Spectrum s príslušenstvom"
coverCredit: "Foto: Marcin Wichary from San Francisco, U.S.A. / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ZX_Spectrum_and_peripherals_(2190356060).jpg"
tags: [it-správy, maker, doom, linux]
date: 2026-12-27 07:11
image: /articles/doom-hidden-inside-gif/share-sk.jpg
---

V obyčajných obrázkových súboroch sa dá ukryť DOOM aj malý systém Linux. Ukazuje to projekt, ktorý zverejňuje ProgrammingAllar. Existujú dve verzie, animovaný GIF a PNG. Obe sa otvoria ako bežný obrázok, ten istý súbor však dokáže spustiť aj virtuálny počítač. Hackaday o projekte napísal 26. decembra.

Systém sa volá Dope OS. Stránka projektu ho opisuje ako Linux vo vlastnom virtuálnom počítači v jedinom súbore.

## Jeden súbor, viac podôb

Trik je v názve súboru. Keď príponu obrázka zmeníte na .html, prehliadač ho otvorí ako stránku a naštartuje systém. S príponou .zip sa dá rozbaliť. S príponou .dmg sa dá pripojiť ako obraz disku, teda formát, ktorý používa macOS.

Funguje to preto, že programy hľadajú svoje údaje na rôznych miestach súboru a ostatné zvyčajne ignorujú. Prehliadač obrázkov ukáže obrázok a ďalší obsah si nevšíma. Súbory platné vo viacerých formátoch naraz sa často označujú ako polygloty.

Na to, čo je vnútri, je veľkosť skromná. GIF má 6,4 MB a PNG 4,1 MB. Hackaday upozorňuje aj na to, že v priečinku /bin je príkazový riadok, v ktorom nájdete viac než len DOOM.

## Obrázok, ktorý kontroluje sám seba

Dope OS si vypočíta vlastný odtlačok SHA-256. Kontrolná hodnota je vypísaná aj v obrázku, takže ich môžete porovnať a zistiť, či súbor niekto nezmenil.

V komentároch na Hackaday sa objavila výhrada, ktorú píše jpa. Hodnota v obrázku má iba 48 bitov. Podľa komentára je to dosť málo na to, aby niekto s dostatočným výpočtovým výkonom vytvoril iný súbor s rovnakou hodnotou. Kontrola je teda pekný detail, nie silná ochrana.

## Starý nápad v novej podobe

Hackaday písal o podobných pokusoch už skôr. V roku 2018 to bol obrázok na Twitteri, ktorý v archíve ZIP obsahoval Shakespearovo dielo. V roku 2025 jeden súbor fungoval až v šiestich formátoch.

DOOM je pri takýchto projektoch obľúbený. Medzi programátormi sa stalo tradíciou spúšťať strieľačku z roku 1993 na nečakaných zariadeniach a miestach. Aj tento projekt bol oznámený v komunite na Reddite, ktorá sa tomu venuje.

## Čo to znamená pre vás

Projekt je ukážka a samotným zobrazením obrázka sa skrytý systém nespustí. Súbor musíte sami premenovať a otvoriť.

Dobre však vidno, že názov súboru ani náhľad neprezradia celý obsah. Nepremenúvajte a neotvárajte súbory od cudzích ľudí len preto, že vás o to žiada správa. Ak prevádzkujete web, na ktorý sa dajú nahrávať obrázky, oplatí sa ich na serveri znova zakódovať. Údaje, ktoré k obrázku nepatria, sa tým spravidla odstránia.

Zdroj: [Hackaday](https://hackaday.com/2026/12/26/hiding-doom-inside-a-gif-of-doom-is-pretty-dope/)
