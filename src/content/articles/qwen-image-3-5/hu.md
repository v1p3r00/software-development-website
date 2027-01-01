---
title: "Száz szerkesztés után is egységes képet ígér az Alibaba új modellje, a Qwen-Image-3.5"
description: "Akár 10 referenciaképet kombinál, és átlátszó hátterű grafikát is készít. Egy kép 0,012 dollártól érhető el, a modell viszont nem tölthető le."
cover: "/images/library/lib-creative-drawing-tablet-2/cover.webp"
coverAlt: "Rajztábla a tollával"
coverCredit: "Fotó: Joe Ravi / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Wacom_Intuos4_Pen_Tablet.jpg"
tags: [it-hírek, ai, creative-tools]
date: 2027-01-01 07:27
image: /articles/qwen-image-3-5/share-hu.jpg
---

Az Alibaba Qwen csapata 2026. december 30-án mutatta be a Qwen-Image-3.5 képmodellt. Szövegből készít képet, meglévő képeket szerkeszt, és sok körön át folytatja a módosítást. A fő ígérete az egységesség: a csapat szerint a kép érintetlenül hagyandó részei több mint 100 szerkesztés után sem változnak meg.

Ez a cég saját állítása. Az alábbi részletek az Alibaba bejelentéséből és a Yahoo News Taiwan cikkéből származnak.

## Miért nehéz az ismételt szerkesztés

Sok képgenerátor minden kérésnél újrarajzolja az egész képet. Egy háttércsere így megváltoztathat egy arcot, elmozdíthat egy logót, vagy elmoshat egy feliratot. Az Alibaba szerint a korábbi eszközöknél az ilyen hiba már három-öt szerkesztés után megjelenhetett.

A Qwen-Image-3.5 állítólag csak a kért területen módosít. Ezt kijelöléssel, maszkkal vagy ecsettel lehet megjelölni. A cég a webáruházakat, a márkareklámokat és a filmes képes forgatókönyveket említi jellemző felhasználásként.

## Mit tud még

- **Legfeljebb 10 referenciakép:** különböző képekről származó emberek, termékek, kellékek és helyszínek kerülhetnek egy jelenetbe. A modell összehangolja a méretet, a perspektívát és a fényeket.
- **Átlátszó háttér:** közvetlenül készít átlátszó PNG-t, és meglévő grafika szerkesztésekor is megőrzi az átlátszóságot.
- **Szöveg a képen:** több tucat nyelvet kezel, köztük az angolt, a németet, a franciát, a spanyolt, az arabot, a kínait és a japánt. A cikkből nem derül ki, hogy a magyar és a szlovák köztük van-e.
- **Segítség a kéréshez:** a rövid leírást részletesebbre bővítheti, és a weben is kereshet hozzá információt.

## Mennyibe kerül

Az ár a kész kép méretétől és a referenciaképek számától függ:

- 0,012 dollár egy 1K felbontású kép
- 0,024 dollár egy 2K felbontású kép
- 0,008 dollár minden egyes referenciakép

Egy tíz referenciaképből készülő 1K-s kép tehát nagyjából 0,092 dollár, egyetlen referenciaképpel 0,020 dollár. Minden újabb szerkesztési kör új kérés, így egy hosszú módosítási sor ára összeadódik.

A modell a QwenCloud és az Alibaba Cloud Model Studio felületén át érhető el, és van egy kipróbálásra szánt weboldal is. Percenként 60, egyszerre pedig 10 kérés a korlát.

## Ezúttal nincsenek nyílt súlyok

A korábbi Qwen-Image nyílt súlyokkal, Apache 2.0 licenccel jelent meg, tehát bárki letölthette, a saját gépén futtathatta, és üzleti célra is használhatta. A 3.5-ös változat csak a felhőben fut. Nincs fent a Hugging Face-en, és az Alibaba nem tette közzé a súlyait.

A felhasználó számára ez azt jelenti, hogy minden szerkesztett kép az Alibaba szervereire kerül. Az árakról és arról is a cég dönt, meddig marad elérhető ez a változat.

## Mennyire jó

Az Arena ranglistáján, az egy képet szerkesztő modellek között a hírek szerint 1481 pontot ért el. Ez a világon a második, a kínai modellek között az első helyet jelentené. Az Arenában emberek hasonlítanak össze két eredményt úgy, hogy nem tudják, melyik modell készítette őket. A Yahoo News Taiwan megjegyzi, hogy a szám sajtóhírekből származik, nem elsődleges forrásból. Az ilyen rangsor ráadásul minden új modellel változhat.

## Mit jelent ez a vállalkozásodnak

- **Próbáld ki a saját termékeden.** Végy egy termékfotót, módosítsd egymás után hússzor, majd hasonlítsd össze az utolsó képet az elsővel. Figyeld a logót, a címkét és a színeket.
- **Kész képre számolj.** Egy használható képhez több próbálkozás és sok referenciakép is kellhet. Mindet add össze, ne csak a legolcsóbb árat nézd.
- **Vigyázz a személyes adatokra.** Az ügyfelek és a munkatársak fotói személyes adatok. Mielőtt felhőbe küldöd őket, ellenőrizd a szerződést, a szerverek helyét és a GDPR szerinti jogalapot.
- **Ha helyben futtatnád,** a régebbi, nyílt súlyú Qwen-Image továbbra is választható.
- **Ne vezesd félre a vevőt.** A termékképnek azt kell mutatnia, amit a vásárló megkap, akkor is, ha a hátteret egy modell szépítette meg.

Forrás: [Qwen](https://qwen.ai/blog?id=qwen-image-3.5), [Yahoo News Taiwan](https://tw.news.yahoo.com/%E9%98%BF%E9%87%8C%E5%B7%B4%E5%B7%B4%E7%99%BC%E8%A1%A8-qwen-image-3-5-223847494.html)
