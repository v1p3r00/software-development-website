---
title: "Az Ubuntu 26.04-ben billentyűparanccsal rejthetők el a sudo jelszócsillagai"
description: "A sudo-rs alapból mutat visszajelzést, egy billentyűkombináció kikapcsolja."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, disztribúciók, biztonság]
date: 2026-04-02 19:15
---

Az Ubuntu 26.04 LTS felhasználói, akik csendben szeretik begépelni a sudo jelszavukat, egyetlen billentyűvel kikapcsolhatják a csillagokat. A sudo-rs, a sudo Rustban újraírt változata, amelyet az Ubuntu alapértelmezettként szállít, egy frissítéssel azt tudja, hogy a jelszó beírása közben a Tab lenyomása elrejti a visszajelzést. Az OMG! Ubuntu 2026. április 2-án számolt be a változásról, néhány héttel a végleges 26.04 megjelenése előtt.

## Alapból csillagok

Az Ubuntu a 25.10-es kiadásban váltott a klasszikus sudóról a sudo-rs-re. A 26.04 LTS-hez a fejlesztők tovább mentek, és a sudo-rs minden leütött karakterhez csillagot mutat. Az OMG! Ubuntu szerint ez közel 40 év megszokott, és sokak számára zavaros viselkedésének vége, mert a hagyományos sudo gépelés közben semmit sem ír ki.

A csend nem véletlen volt. A csillagok elárulják a jelszó hosszát bárkinek, aki a vállunk fölött néz, vagy látja a megosztott képernyőt. Néhány felhasználó ezt szóvá is tette az új alapértelmezés bejelentésekor, a sudo-rs projekt pedig GitHub-hibajegyében egy vészkijárat lehetőségét vitatta meg számukra.

## Hogyan működik a Tab

Az új frissítés ezt a vészkijáratot hozza. A jelszó beírása közben bármikor, akár az elején, akár félúton lenyomva a Tabot a sudo-rs abbahagyja a csillagok kiírását, és egy `(no-echo)` üzenetet jelenít meg. Egy javítás gondoskodik arról, hogy maga a Tab ne számítson a jelszó egyik karakterének.

A frissítés a cikk hetében került fel az Ubuntu 26.04 csomagtárolójába, és a Szoftverfrissítőn vagy az `apt` paranccsal érkezik. Az Ubuntu 25.10-et nem érinti, ott marad a néma működés.

## A csillagok végleges kikapcsolása

A Tab csak az aktuális jelszókérésre hat. Azok a rendszergazdák, akik minden kérésnél a régi, teljesen néma működést szeretnék, ezt továbbra is visszaállíthatják a sudoers beállításainak módosításával.

## Miért fontos

A kis változás megmutatja, mennyire érzékenyek a régóta megszokott alapbeállítások. A csillagok barátságosabbá teszik a sudót a kezdők számára, akik néma jelszókérésnél gyakran azt hiszik, hogy elromlott a billentyűzetük. A tapasztalt felhasználók és a képernyőjüket bemutatók pedig gyors utat kapnak vissza a régi viselkedéshez, konfigurációs fájlok szerkesztése nélkül.

Kapcsolódó link: a [sudo-rs GitHub-hibajegye](https://github.com/trifectatechfoundation/sudo-rs/issues/1487), ahol a vészkijáratról vitatkoztak.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/04/sudo-rs-password-feedback-toggle), 2026. április 2.
