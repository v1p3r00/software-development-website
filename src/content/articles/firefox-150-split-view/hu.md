---
title: "Linuxos emojiválasztót és PDF-oldalrendezést hoz a Firefox 150"
description: "A hivatkozások már közvetlenül osztott nézetben is megnyithatók."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, nyílt forráskód, web]
date: 2026-04-20 15:45
---

A Mozilla kiadta a Firefox 150-et. A frissítés bővíti az új osztott nézetet, natív emojiválasztót hoz Linuxra, lehetővé teszi a PDF-oldalak átrendezését, és engedélykérésre kötelezi a weboldalakat, mielőtt a helyi hálózat eszközeihez csatlakoznának. Az OMG! Ubuntu 2026. április 20-án írt a kiadásról, amikor az felkerült a Mozilla szervereire, egy nappal a hivatalos indulás előtt.

## Jobb osztott nézet és lapkezelés

Az osztott nézet, amely két lapot mutat egymás mellett, több módon is elérhető lett. A jobb gombos menü új „Open Link in Split View” pontja közvetlenül az aktuális oldal mellett nyit meg egy hivatkozást. A „Reverse Tabs” opció megcseréli a két oldalt, új osztás indításakor pedig a nyitott lapok között is lehet keresni.

Több lap egyszerre is megosztható: Shift+kattintással kijelölve, a Megosztás, majd a Hivatkozások másolása paranccsal az összes címük vágólapra kerül. A Beállítások, Lapok alatt egy új opció kikapcsolja a lapcsoportok létrehozását, amikor egy lapot egy másikra húzunk, amit egyes felhasználók véletlenül váltottak ki.

## PDF-szerkesztés és fordítás

A beépített PDF-szerkesztő mostantól át tudja rendezni, másolni, beilleszteni, törölni és exportálni a kijelölt oldalakat, amihez korábban külön eszköz kellett. Az új about:translations oldal tetszőleges szöveg alkalmi fordítását kínálja, és a címsorba „tra” beírásával érhető el. A címsor sebességet is átvált, például „1000 mph to km/h”.

## Engedély a helyi hálózathoz

A weboldalaknak mostantól engedélyt kell kérniük, mielőtt a felhasználó helyi hálózatán lévő eszközökhöz, például routerekhez, nyomtatókhoz vagy okosotthon-központokhoz csatlakoznának. Eddig ez a védelem csak a fokozott követés elleni védelem szigorú módjában működött. A változás bezár egy utat, amelyen kártékony oldalak a router mögötti eszközöket pásztázhatták vagy támadhatták.

## Linux és más platformok

Linuxon a natív GTK emojiválasztó a Ctrl és a pont billentyűvel nyílik meg, hacsak egy disztribúció meg nem változtatta a gyorsbillentyűt. A Mozilla önálló .rpm csomagot is kínál a Fedora, az openSUSE és más RPM-alapú rendszerek számára. Ubuntun a Firefox Snapként érkezik, és a háttérben frissül.

Windowson a Firefox webalkalmazások már a Microsoft Store-ból telepített böngészőben is elérhetők, a profilkezelő és a profilmentés pedig Windows 10-re és 11-re is megérkezik.

A webfejlesztőknek a Firefox 150 hozza az AriaNotify API-t, a :playing és :paused pszeudoosztályokat, a highlightsFromPoint() API-t, a light-dark() függvényt képekhez és egy pszeudoosztály-kapcsoló panelt a fejlesztői eszközökben. A kiadás biztonsági javításokat is tartalmaz, ezeket a Mozilla MFSA 2026-30 közleménye sorolja fel.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/04/firefox-150-features), 2026. április 20.
