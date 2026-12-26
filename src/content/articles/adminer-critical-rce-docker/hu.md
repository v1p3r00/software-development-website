---
title: "Kritikus hibát javít az Adminer 6.3.4, a támadónak be sem kellett lépnie"
description: "Minden verzió érintett a 6.3.3-ig bezárólag, és a hivatalos Docker-kép a kiadás napján még a régit adta. Frissíts, vagy korlátozd a belépőoldal elérését."
cover: "/images/library/lib-hw-server/cover.webp"
coverAlt: "Blade szerverek egy rackben"
coverCredit: "Fotó: devopstom / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Viglen_blade_servers.jpg"
tags: [it-hírek, security, databases]
date: 2026-12-26 07:26
image: /articles/adminer-critical-rce-docker/share-hu.jpg
---

Belépés nélkül kihasználható, kritikus biztonsági rés van az Adminerben, a böngészőből használható népszerű adatbázis-kezelőben. A fejlesztő december 25-én adta ki a javított 6.3.4-es verziót, a hibát pedig 9,8 pontosra értékelte a 10-es skálán. A 6.3.3-ig bezárólag minden verzió érintett.

Ha egy támadó eléri a belépőoldalt, bizonyos feltételek mellett saját kódot futtathat a szerveren. A kód a webszerver jogaival fut, nem rootként. A The Hacker News cikkének megjelenésekor nem volt hír valódi weboldalak elleni támadásról. A biztonsági közlemény azonban működő bemutatót is tartalmaz, ezért próbálkozásokra számítani kell.

## Kit érint

A közlemény szerint több feltételnek kell egyszerre teljesülnie:

- telepítve van a PHP PostgreSQL-illesztője, a pdo_pgsql
- a szerver kapcsolatot tud nyitni külső címek felé
- az ideiglenes mappából lehet programot futtatni
- a rendszer engine-támogatással rendelkező OpenSSL 3-at használ

Akkor is érintett lehetsz, ha csak MySQL-hez használod az Adminert, mert a PostgreSQL-illesztő ettől még ott lehet a gépen. A 6.x ág mindkét hivatalos Docker-változata tartalmazza. A fejlesztő a 6.3.3, a 6.3.2, az 5.4.2 és az 5.0.6 Docker-képén, valamint Debian 13-on, Apache és nginx webszerverrel is igazolta a támadást.

A régebbi 5.x ághoz a megjelenéskor még nem volt javított kiadás.

## Késett a Docker-kép

December 25-én délután a hivatalos Docker-kép „latest” címkéje még a sebezhető 6.3.2-es verzióra mutatott. Aki akkor töltötte le újra, nem kapta meg a javítást. A képet több mint 100 millió alkalommal töltötték le, bár ez a szám nem árulja el, hány példány fut ténylegesen.

A hibát egy „thecasual” néven feltüntetett kutató jelentette. A közlemény azonosítója GHSA-ppcf-545x-q33p, CVE-számot addig nem kapott.

A 6.3.4 egy második rést is bezár. MySQL és MariaDB esetén egy előre elkészített adatbázismentés importálása rendszergazdai jogú parancsokat futtathatott.

## Mit tegyél

- Cseréld le az Adminer fájlját a 6.3.4-es vagy újabb verzióra. Töröld a más néven elmentett régi példányokat is.
- Docker esetén az új kép letöltése után hozd létre újra a konténert, majd nézd meg a futó Adminerben, melyik verziót írja ki. A letöltéstől magától nem változik meg egy már futó konténer.
- Ha ma nem tudsz frissíteni, korlátozd a belépőoldal elérését a hálózaton vagy a webszerveren, például a VPN-edre. A közlemény szerint a login-ip bővítmény nem állítja meg ezt a támadást.
- Ha az oldal az internet felől nyitva volt, nézd át a webszerver naplóit, vesd össze a szerver fájljait tiszta példányokkal, és cseréld le az ott használt adatbázisjelszavakat.

Idén nem ez az első ilyen eset. Júliusban a Microsoft SQL Server illesztőjében, szeptemberben pedig két további helyen hoztak nyilvánosságra belépés nélkül kihasználható hibát.

## Mit jelent ez a vállalkozásodnak

Az Adminer gyakran fejlesztés vagy költöztetés közben kerül fel a szerverre, aztán ott felejtik. Egyetlen PHP-fájl, amelyet könnyű feltölteni, és könnyű megfeledkezni róla. Kérdezd meg a weboldalad üzemeltetőjét, fent van-e az Adminer a szerveren, melyik verzió, és ki tudja megnyitni.

Egy adatbázis-kezelőnek nem kell az egész internet felől elérhetőnek lennie. Ha csak néha van rá szükség, használat után töröld.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/adminer-fixes-critical-pre-auth-rce.html)
