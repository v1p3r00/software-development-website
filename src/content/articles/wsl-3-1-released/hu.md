---
title: "Megjelent a WSL 3.1: több tucat hibajavítás és fejlesztett konténereszköz"
description: "A Windows Subsystem for Linux új kiadása a wslc konténereszközt fejleszti, a szolgáltatásnál bekapcsolja az Arbitrary Code Guardot, és sok hibát javít."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, windows, fejlesztők]
date: 2026-12-13 07:35
image: /articles/wsl-3-1-released/share-hu.jpg
---

A Microsoft pénteken kiadta a Windows Subsystem for Linux (WSL) 3.1-es verzióját. Ez a legújabb funkciófrissítés ahhoz a réteghez, amellyel a Windows-felhasználók Linux-disztribúciókat és -eszközöket futtathatnak a Windows-alkalmazásaik mellett. A Phoronix beszámolója szerint a kiadás elsősorban a stabilitásról szól: a kódbázis számos pontján összesen több tucat hibát javítottak, emellett néhány új funkció és biztonsági változtatás is bekerült.

A WSL mára sok Windowson dolgozó fejlesztő alapeszköze lett. Linux-parancssort, fordítóeszközöket, adatbázisokat és konténereket futtatnak vele, külön virtuális gép vagy kettős rendszerindítás nélkül.

## Változások a konténereszközben

A felsorolt fejlesztések egy része a wslc-t érinti, a WSL konténerekhez készült parancssori eszközét. A 3.1-es verzió újdonságai:

- A `wslc events` parancs kimenetében megjelennek a Docker-képfájlokkal kapcsolatos események is, így az eseményeket figyelő eszközök a képfájlok mozgását is látják.
- Biztonságosabbá tették a WSLC localhost-névfeloldását.
- Javult a WSLC indítási diagnosztikája, ami megkönnyíti annak kiderítését, miért nem indul el a konténerkörnyezet.

## Hálózat és biztonság

A Microsoft bekapcsolta a TCP_NODELAY beállítást a localhost-továbbító kapcsolatokon. Ez kikapcsolja a kis hálózati csomagok pufferelését, ami jellemzően csökkenti a késleltetést az interaktív forgalomnál, például a fejlesztői szervereknél, a hibakeresőknél és azoknál az adatbázis-klienseknél, amelyek localhoston keresztül érik el a Linuxon futó szolgáltatásokat.

Biztonsági oldalon a szolgáltatás szintjén bekapcsolták az Arbitrary Code Guardot (ACG). Ez a Windows egyik kihasználás elleni védelme, amely megakadályozza, hogy egy folyamat futás közben futtatható kódot hozzon létre vagy módosítson a memóriában. A Phoronix szerint a változás a WSL-szolgáltatás folyamatbiztonságát erősíti.

## Jobban látható életben tartási beállítás

A kiadás a „Keep WSL VM alive” beállítást is jobban láthatóvá teszi a felhasználók számára. Ez szabályozza, hogy a WSL mögötti könnyűsúlyú virtuális gép tovább fusson-e, amikor egyetlen Linux-folyamat sem aktív. Ha életben marad, elmarad az indulási késleltetés, ha leáll, memória szabadul fel más alkalmazásoknak.

A változások teljes listája a WSL 3.1.0 kiadási megjegyzéseiben olvasható a GitHubon.

## Mit jelent ez a vállalkozásodnak

Azoknak a fejlesztőcsapatoknak, amelyek Windowson dolgoznak, de Linux-szerverekre telepítenek, a WSL frissítései közvetlenül hatnak a napi munkára. A 3.1 karbantartási kiadás, így a telepítés fő oka a hibajavítások és a szigorúbb védelem.

- Ellenőrzötten vezesd be a frissítést a fejlesztői gépeken, például előbb egy tesztcsoportnál, és nézd meg, hogy a belső szkriptek és konténeres folyamatok továbbra is működnek-e.
- Ha a csapat wslc-t használ konténerekhez, indítási hiba esetén nézd meg az új diagnosztikai információkat.
- Állíts be céges alapértelmezést a „Keep WSL VM alive” opcióra. Kevés memóriával rendelkező laptopokon jobb lehet, ha a virtuális gép tétlenség esetén leáll.
- Tartsd a WSL-t azon szoftverek listáján, amelyeket az IT rendszeresen frissít, hiszen olyan kódot futtat, amely a Windows- és a Linux-fájlokhoz is hozzáfér.

Forrás: [Phoronix](https://www.phoronix.com/news/Windows-WSL-3.1-Released)
