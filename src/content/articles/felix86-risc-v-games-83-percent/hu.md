---
title: "A natív sebesség 83%-át is eléri RISC-V gépen a felix86, már 200 x86-os játék működik vele"
description: "A nyílt forráskódú emulátor 27.01-es verziója nagyjából kétszer olyan gyors, mint az egy évvel korábbi. A nagy játékok elindulnak, de még lassúak."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, open-source]
date: 2027-01-02 07:11
image: /articles/felix86-risc-v-games-83-percent/share-hu.jpg
---

2027. január 1-jén megjelent a felix86 emulátor 27.01-es verziója. A nyílt forráskódú program x86-os processzorokra készült linuxos és windowsos játékokat futtat RISC-V gépeken, és a legjobb tesztben már a natív sebesség 83 százalékát éri el.

A rekordhoz kell egy kis magyarázat. A 7-Zip kicsomagolásából származik, ami processzorteszt. A teljes tesztsor átlaga a natív sebesség nagyjából kétharmada, a kipróbált játékok pedig még lassúak.

## Mit csinál az emulátor

A RISC-V nyílt utasításkészlet, bárki tervezhet rá processzort. A PC-s játékok viszont az Intel és az AMD x86-os chipjeire készülnek, ezért egy RISC-V processzor nem tudja közvetlenül futtatni őket. A felix86 futás közben fordítja le az x86-os utasításokat.

A teszttáblázat a lefordított programokat ugyanannak a szoftvernek a natív RISC-V változatával veti össze:

- 7-Zip kicsomagolás: a natív sebesség 83%-a, egy éve 44% volt
- 7-Zip tömörítés: 79%, korábban 45%
- Coremark: 76%, korábban 28%
- x264 videókódolás: 63%, korábban 32%
- SQLite: 42%, korábban 28%

A 27.01-es verzió átlagosan nagyjából kétszer olyan gyors, mint az egy évvel korábbi 26.01.

## Hogyan futnak a játékok

A projekt listáján már 200 működő cím van. Köztük az Assassin's Creed Origins, a Ghost of Tsushima, a Red Dead Redemption és a War Thunder. A „működő” itt annyit jelent, hogy nincs hiba vagy összeomlás. Jó sebességet nem ígér.

A fejlesztők saját mérései megmutatják a korlátokat. Az Assassin's Creed Origins átlagosan körülbelül 26, a The Witcher 3 körülbelül 22, a Ghost of Tsushima nagyjából 12 képkockát ért el másodpercenként. A kiadási jegyzet nem nevezi meg a teszthez használt hardvert, a szerző pedig jobb RISC-V gépeket szeretne.

## Kevesebb akadás közös gyorsítótárral

A legnagyobb technikai újítás egy kísérleti közös kódgyorsítótár. Eddig a játék minden szála külön tárolta a lefordított kódot, így ugyanazt a munkát többször is el kellett végezni. Az új beállítással a szálak osztoznak rajta.

Az Assassin's Creed Originsben a leglassabb képkocka ideje 366-ról 130 ezredmásodpercre csökkent, a kód memóriaigénye pedig 498-ról 275 MB-ra. A játék 21 másodperccel hamarabb indult el. Az átlagos képkockaszám kicsit romlott, 26,6-ról 25,9-re. A Ghost of Tsushimában több lett a nagyon hosszú képkocka, a funkció ezért alapból ki van kapcsolva.

A Ubisoft Connectet használó játékok egy kerülő megoldással már elindulnak, később alaposabb javítás jön. A Steam Big Picture módja is működik.

## Mit jelent ez neked

Ha játszani szeretnél, továbbra is az x86-os PC vagy a Steam Deck az értelmes választás. A felix86 most fejlesztőknek, tesztelőknek és RISC-V fejlesztőlapok tulajdonosainak érdekes, akik csak x86-ra létező programot futtatnának.

Ha van ilyen géped, a közös gyorsítótárat a `FELIX86_SHARED_CODE_CACHE=1` beállítással próbálhatod ki. A projekt arra is kéri a felhasználókat, hogy teszteljenek játékokat, mert sok cím működhet úgy, hogy még nincs a listán.

A RISC-V-nek az emulátor egy akadállyal kevesebbet jelent. Az új processzortípusok gyakran a hiányzó szoftverek miatt küszködnek, a fordítással viszont a régi programok is elérhetők, amíg el nem készülnek a natív változatok.

Forrás: [felix86](https://felix86.com/felix86-27-01/), [Phoronix](https://www.phoronix.com/news/Felix86-83p-Native-Performance)
