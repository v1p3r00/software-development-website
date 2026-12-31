---
title: "Windowsra is megjelent a saját motorral készülő Ladybird böngésző alfája"
description: "A 2026.53.0-s verziótól natív Windows-változat is van, egyelőre csak x64-es gépekre. A csapat hibákra figyelmeztet, és biztonságot sem ígér."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasszikus IBM Model M mechanikus billentyűzet"
coverCredit: "Fotó: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-hírek, open-source, web]
date: 2026-12-31 07:39
image: /articles/ladybird-browser-windows/share-hu.jpg
---

Már Windowson is kipróbálható a Ladybird böngésző. A projekt alapítója, Andreas Kling 2026. december 30-án jelentette be, hogy az alfa a 2026.53.0-s verziótól a Microsoft rendszerén is fut. Eddig csak Linuxra és macOS-re léteztek tesztváltozatok.

A Ladybird azon kevés böngésző egyike, amely nem a Google, az Apple vagy a Mozilla motorjára épül. Az oldalak megjelenítését és a szkriptek futtatását a csapat saját kódja végzi. Kling szerint a windowsos kiadást jóval későbbre tervezték, de annyian kérték, hogy előrehozták.

## Natív windowsos program

A Windows-változat ugyanazt a motort használja, mint a macOS-es és a linuxos, és natív programként fut. A bejelentés szerint ezeket igazították a rendszerhez:

- az oldalakat a Direct3D, a Windows grafikus felülete rajzolja ki
- a videók dekódolását a grafikus chip végzi
- a webes tartalom homokozóban, a gép többi részétől elkülönítve fut
- a helyesírás-ellenőrzés és a médiavezérlés a Windows beépített szolgáltatásait használja
- a böngésző magától le tudja tölteni és telepíteni az új verziókat

A letölthető változat csak x64-es, vagyis 64 bites Intel vagy AMD processzoros gépeken működik. Armos windowsos laptopokra készült kiadásról nem esik szó, és az sem derül ki, melyik Windows-verzió kell hozzá legalább.

## A legfiatalabb a három közül

Kling azt kéri, hogy mindenki számítson hibákra. A három változat közül a windowsos a legfiatalabb, ezért olyan gondok is előjöhetnek benne, amelyek macOS-en vagy Linuxon nem.

A biztonságról ugyanilyen nyíltan ír: az alfában „semmilyen ígéretet nem teszünk a biztonságra”. A homokozó csökkenti a rosszindulatú oldalak kockázatát, a csapat azonban nem állítja, hogy a böngésző mindennapi használatra biztonságos.

A hibásan működő oldalakat a böngészőből is be lehet jelenteni. Összeomlás után előbb elolvashatod a hibajelentést, és csak utána döntesz arról, hogy elküldöd-e. A csapat szerint az alfa első hónapjában érkezett jelentések sok hiba javításában segítettek.

## Egy hónappal az első alfa után

A Ladybird négy év fejlesztés után, [2026 novemberében jutott el az alfáig](/hu/articles/ladybird-browser-alpha/). Abban a kiadásban már voltak lapok, könyvjelzők, előzmények és beépített tartalomblokkoló, bővítmények viszont nem, és más böngészőből sem lehetett adatot átvenni. Néhány oldal nem működött.

A projektet szponzorok és adományozók tartják fenn, így a csapat teljes munkaidőben dolgozhat rajta. Szinte az összes többi böngésző három motor egyikére támaszkodik: a Google Blinkjére, az Apple WebKitjére vagy a Mozilla Geckójára. A weboldalakat többnyire ezekben tesztelik, egy új motornak tehát olyan oldalakkal is boldogulnia kell, amelyeket benne még senki sem próbált ki.

## Mit jelent ez a vállalkozásodnak

A Ladybird még nem munkára való böngésző. Ha viszont van weboldalad, érdemes tudnod róla, és a Windows-változattal sokkal egyszerűbb kipróbálni.

- **Ne lépj be vele fontos fiókokba.** A bankolást, a levelezést és a céges rendszereket hagyd olyan böngészőben, amely teljes biztonsági támogatást kap.
- **Nézd meg benne az oldaladat.** Ha valami szétesik, először azt ellenőrizd, nem épít-e a kódod olyasmire, ami csak a Chrome-ban működik. A javítás a Firefoxot és a Safarit használó látogatóidnak is jól jöhet.
- **Jelentsd, ami nem megy.** Egy érthető hibajelentés sokat segít a fejlesztőknek.
- **Használj tartalék vagy virtuális gépet.** Így az alfa állapotú program távol marad a munkafájljaidtól.

Forrás: [Ladybird](https://ladybird.org/posts/windows-alpha/), [gHacks](https://www.ghacks.net/2026/11/27/ladybird-browser-enters-alpha-bringing-a-fourth-independent-engine-to-the-web/)
