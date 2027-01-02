---
title: "Felix86 spúšťa softvér pre x86 na RISC-V až na 83 % natívnej rýchlosti, funguje 200 hier"
description: "Verzia 27.01 emulátora s otvoreným kódom je asi dvakrát rýchlejšia než pred rokom. Veľké hry sa spustia, väčšinou však bežia pomaly."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, open-source]
date: 2027-01-02 07:11
image: /articles/felix86-risc-v-games-83-percent/share-sk.jpg
---

Emulátor felix86 dostal 1. januára 2027 verziu 27.01. Program s otvoreným kódom spúšťa na počítačoch s RISC-V linuxové a windowsové hry určené pre procesory x86 a v najlepšom teste dosahuje 83 % natívnej rýchlosti.

Tento rekord treba vysvetliť. Pochádza z rozbaľovania v programe 7-Zip, čo je test procesora. Priemer všetkých testov je približne dve tretiny natívnej rýchlosti a vyskúšané hry sú stále pomalé.

## Čo emulátor robí

RISC-V je otvorená inštrukčná sada, podľa ktorej môže procesor navrhnúť ktokoľvek. Počítačové hry sa však pripravujú pre čipy x86 od Intelu a AMD, takže ich procesor RISC-V nevie spustiť priamo. Felix86 prekladá inštrukcie x86 počas behu programu.

Tabuľka testov porovnáva preložené programy s natívnou verziou toho istého softvéru pre RISC-V:

- rozbaľovanie v 7-Zip: 83 % natívnej rýchlosti, pred rokom 44 %
- kompresia v 7-Zip: 79 %, predtým 45 %
- Coremark: 76 %, predtým 28 %
- kódovanie videa x264: 63 %, predtým 32 %
- SQLite: 42 %, predtým 28 %

Verzia 27.01 je v priemere asi dvakrát rýchlejšia než rok stará verzia 26.01.

## Ako bežia hry

Projekt má na zozname už 200 fungujúcich titulov. Patria k nim Assassin's Creed Origins, Ghost of Tsushima, Red Dead Redemption a War Thunder. Slovo „fungujúci“ tu znamená hru bez chýb a pádov. Dobrú rýchlosť nesľubuje.

Limity ukazujú merania samotných vývojárov. Assassin's Creed Origins dosahuje v priemere asi 26 snímok za sekundu, The Witcher 3 asi 22 a Ghost of Tsushima približne 12. Poznámky k vydaniu neuvádzajú, na akom hardvéri testy prebehli, a volajú po lepšom hardvéri RISC-V.

## Menej zasekávania vďaka spoločnej pamäti

Najväčšou technickou zmenou je experimentálna spoločná vyrovnávacia pamäť kódu. Doteraz si každé vlákno hry ukladalo preložený kód samostatne, takže sa tá istá práca robila viackrát. S novou voľbou ho vlákna zdieľajú.

V hre Assassin's Creed Origins sa najpomalšia snímka skrátila z 366 na 130 milisekúnd a pamäť pre kód klesla zo 498 na 275 MB. Hra sa spustila o 21 sekúnd skôr. Priemerný počet snímok mierne klesol, z 26,6 na 25,9. V Ghost of Tsushima veľmi dlhých snímok pribudlo a funkcia je predvolene vypnutá.

Hry cez Ubisoft Connect sa už spustia vďaka dočasnému riešeniu, dôkladnejšia oprava sa pripravuje. Funguje aj režim Big Picture v Steame.

## Čo to znamená pre vás

Ak sa chcete hrať, rozumnou voľbou zostáva počítač s x86 alebo Steam Deck. Felix86 je dnes zaujímavý pre vývojárov, testerov a majiteľov dosiek RISC-V, ktorí potrebujú program existujúci iba pre x86.

Ak takú dosku máte, spoločnú pamäť vyskúšate nastavením `FELIX86_SHARED_CODE_CACHE=1`. Projekt zároveň prosí používateľov o testovanie hier, lebo mnohé tituly môžu fungovať aj bez toho, aby boli na zozname.

Pre svet RISC-V odstraňuje emulátor jednu z prekážok. Nové typy procesorov často brzdí chýbajúci softvér a preklad sprístupní staré programy, kým vzniknú natívne verzie.

Zdroj: [felix86](https://felix86.com/felix86-27-01/), [Phoronix](https://www.phoronix.com/news/Felix86-83p-Native-Performance)
