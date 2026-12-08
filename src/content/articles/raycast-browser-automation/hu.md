---
title: "A Raycast mesterséges intelligenciája már a böngészőt is átveszi, űrlapot tölt ki és feladatokat végez"
description: "A Raycast 2.14 Browser Use funkciójával az alkalmazás AI-ja Chrome-ot, Firefoxot vagy Safarit vezérel, és a webes műveleteket a gépen lévő fájlokkal, jegyzetekkel köti össze."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Programozáshoz használt osztott, ergonomikus billentyűzet"
coverCredit: "Fotó: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-hírek, szoftver, ai]
date: 2026-12-08 07:10
---

A Raycast, a Macen és Windowson is népszerű indító- és produktivitási alkalmazás Browser Use néven új funkciót kapott, amellyel a beépített AI átveszi a böngésző irányítását, és elvégzi a felhasználó helyett a feladatokat. A funkció a november 25-én megjelent Raycast 2.14-ben érkezett, és a Raycast böngészőbővítmény 2.0-s verziójával működik. A 9to5Mac december 7-én mutatta be részletesen.

## Mit tud a Browser Use

A Raycast változásnaplója szerint a felhasználó megkérheti a Raycast AI-t, hogy nyisson meg egy oldalt, töltsön ki egy űrlapot, vagy gyűjtsön információt a nyitott lapokból, a könyvjelzőkből és az előzményekből. Az AI átveszi a böngészőlapot, és a háttérben elvégzi a feladatot.

A 9to5Mac a Raycasttól Pedro Duartét idézte, aki szerint „az új Raycast böngészőbővítmény most már át tudja venni a böngésző irányítását, és elvégez helyetted dolgokat”. Jellemző feladat az űrlapkitöltés, a többlépéses folyamatokon való végigkattintás, a keresés és a felhasználó nevében történő posztolás.

A funkció Chrome-mal, Firefoxszal és Safarival működik, a 9to5Mac szerint a Raycast más Chromium-alapú böngészőket is támogat.

## Összeköti a webet és az asztalt

A csak böngészőben működő AI-ügynököktől az különbözteti meg, hogy a Raycast többi részéből is merít. A 9to5Mac szerint a Browser Use felhasználhatja a felhasználó szövegrészleteit (Snippets), gyorslinkjeit, jegyzeteit és vágólap-előzményeit.

A lap Bruno Reis videós producer példáját hozta: a YouTube-on bemutatta, hogyan talált meg egyetlen utasítással epizódfelvételeket a StreamYardon, töltötte le őket, és tette be egy projektmappába a Macén.

Azokon az oldalakon, amelyek támogatják a WebMCP-t, vagyis azt a javasolt szabványt, amellyel a weboldalak közvetlenül elérhetővé tehetik a műveleteiket az AI-ügynököknek, a Raycast teljesen kihagyhatja a grafikus felületet. Duarte szerint így még gyorsabb, mert a felhasználói felület rétegét teljesen átugorja.

## Biztonsági korlátok

Érzékeny lépéseknél, például egy poszt közzététele vagy egy vásárlás előtt az AI a 9to5Mac szerint vagy megerősítést kér, vagy visszaadja az irányítást a felhasználónak, hogy például bejelentkezzen vagy elvégezze a kétlépcsős azonosítást.

Ugyanez a kiadás bevezette a Blokkolt weboldalak beállítást a Beállítások, Bővítmények, Böngésző menüben. Az itt felsorolt oldalakat és aldomainjeiket sem a Raycast AI, sem az MCP-n keresztül csatlakoztatott appok nem olvashatják és nem vezérelhetik. Ha a böngészőkapcsolat megszakad, az AI most elmagyarázza, hogyan lehet helyreállítani.

## Folyamatos AI-fejlesztés

A Browser Use a Raycast AI-funkcióinak sorában a legújabb. Augusztusban jött a Screen Awareness, novemberben pedig a Dictate to AI, amely a hangbevitelt a képernyő tartalmával kombinálja. A Raycast 2.14-ben az AI-csevegésben a nyitott böngészőlapokra is lehet hivatkozni, és a szövegrészleteket a macOS-ből és az Alfredből is importálni lehet.

Sem a változásnapló, sem a 9to5Mac nem közölte, milyen AI-modellek hajtják a funkciót, és kell-e hozzá fizetős előfizetés.

## Mit jelent ez a vállalkozásodnak

A böngészőautomatizáláshoz korábban szkriptek vagy külön eszközök kellettek. A Raycast ezt egy olyan appba teszi, amelyet sok fejlesztő és irodai dolgozó naponta használ. Az ismétlődő webes feladatok, például az adatok mozgatása egy webes alkalmazás és a helyi mappák között vagy ugyanazon űrlapok újra és újra kitöltése, egyetlen utasítással elintézhetők.

A másik oldal a hozzáférés. Egy bejelentkezett böngészőt vezérlő AI a céges webes alkalmazásokban is cselekedhet. Az IT- és biztonsági csapatoknak érdemes eldönteniük, mely belső oldalak kerüljenek a Blokkolt weboldalak listájára, és tudatosítani a munkatársakban, hogy az AI a nevükben is eljárhat. A saját webes szolgáltatásokat üzemeltető cégeknek a WebMCP-támogatást is érdemes figyelemmel kísérniük.

Forrás: [9to5Mac](https://9to5mac.com/2026/12/07/raycast-can-now-automate-tasks-across-websites-and-your-mac/), [Raycast changelog](https://www.raycast.com/changelog/macos/2-14.md)
