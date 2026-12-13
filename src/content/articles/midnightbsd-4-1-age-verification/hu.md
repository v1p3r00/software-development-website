---
title: "Beépített életkor-ellenőrzést hoz a MidnightBSD 4.1, és átáll az OpenSSL 3.5-re"
description: "Az asztali BSD új kiadása életkor-démont és felhasználó-létrehozáskori kérdést vezet be, az OpenSSL-t 1.1.1-ről 3.5-re frissíti, és új alapértelmezett asztalt kap."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, nyílt forráskód, bsd, életkor-ellenőrzés]
date: 2026-12-13 07:20
image: /articles/midnightbsd-4-1-age-verification/share-hu.jpg
---

Szombaton megjelent a MidnightBSD 4.1, az asztali használatra szánt BSD-alapú operációs rendszer új kiadása. A sok biztonsági javítás és szoftverfrissítés mellett a rendszer alapjába beépített életkor-ellenőrzés is érkezett: új felhasználói fiók létrehozásakor a rendszer megkérdezi a felhasználó életkorát. A projekt szerint a funkció a kaliforniai, a coloradói és az illinois-i követelményeknek kíván megfelelni.

A kiadási megjegyzések 2026. december 12-i dátumot viselnek. Telepítőkészletek amd64 és i386 architektúrára érhetők el.

## Hogyan működik az életkor-ellenőrzés

A kiadási megjegyzések szerint két új eszköz felel a funkcióért: az aged démon és az agectl segédprogram. A Phoronix leírása alapján az aged alapértelmezés szerint fut, és Unix domain socketen keresztül válaszol a korosztályra vonatkozó lekérdezésekre. Az adduser parancs új felhasználó létrehozásakor bekéri az életkort, és a 4.1 telepítője is rákérdez a felhasználók beállításakor.

Az mport csomagkezelő is támogatja a korhatárokat, ezeket a csomagok megjegyzéseiben lehet megadni. A libutil könyvtár új agev_* függvényein keresztül más programok is hozzáférhetnek a rendszer életkor-információihoz.

A Phoronix megjegyzi, hogy a fejlesztés különböző amerikai tagállami törvényekre reagál, de hozzáteszi, hogy ezek egy része végül kivételt tett a nyílt forráskódú szoftverekkel. A MidnightBSD ennek ellenére megvalósította a funkciót. Az eddig elérhető dokumentáció nem részletezi, pontosan milyen korosztályokkal dolgozik a rendszer, és mit kezdenek a válaszokkal az alkalmazások.

## Biztonsági javítások és frissítések

A kiadás nagy része a MidnightBSD 4.0 óta összegyűlt biztonsági javításokból áll, köztük sok kernelt érintő javításból. A legnagyobb komponensfrissítés az OpenSSL-é, amely az 1.1.1-es sorozatról a 3.5.10-es verzióra ugrik. Az OpenSSH 10.6p2-re, az mport csomagkezelő 2.8.8-ra frissült. További frissítések: libarchive 3.8.11, OpenNTPD 7.9p1, tzdata 2026f és az NSS 3.131.1 gyökértanúsítványai.

Bekerült egy opcionális init rendszer is, a prowld. A MIPS, a PowerPC és a sparc64 architektúrák támogatása megszűnt.

A kiadási megjegyzések egy fontos ismert hibát is említenek. Az unbound egyik biztonsági közleményét nem sikerült időben javítani, ezért a projekt azt javasolja, hogy az alaprendszerbe épített változat helyett az mports gyűjteményből telepítsék az unboundot. Emellett i386-on egyes DVD-s telepítések nem rakják fel az összes kiválasztott csomagot.

## Új alapértelmezett asztal

Az első indításkor a felhasználó választhat asztali környezetet. Az új alapértelmezés a MidnightBSD Workspace, amely saját X11-es ablakkezelőt használ. A további lehetőségek: Xfce, Cinnamon, MATE, GNOME, KDE Plasma és GNUstep Window Makerrel. GNOME választása esetén a bejelentkezéskezelő mlogind helyett gdm lesz.

## Mit jelent ez a vállalkozásodnak

Az életkor-ellenőrzési törvények kezdenek elérni az operációs rendszer szintjéig, és a MidnightBSD már működő megvalósítást szállít az alaprendszerben. Akkor is érdemes figyelni erre az irányra, ha nem használod ezt a rendszert.

- Ha az amerikai piacra fejlesztesz szoftvert vagy eszközt, nézd meg, vonatkozhatnak-e a termékedre a tagállami életkor-ellenőrzési szabályok, és hogyan használhatók az operációs rendszer szintű jelzések.
- Ha szervereken vagy asztali gépeken MidnightBSD-t futtatsz, a biztonsági javítások miatt tervezd meg az átállást a 4.1-re, és teszteld az OpenSSL-t használó alkalmazásokat, mert az 1.1.1-ről 3.5-re ugrás régebbi kódot eltörhet.
- Az unbound esetében kövesd a kiadási megjegyzések tanácsát, amíg nincs javított alaprendszeri változat.

Forrás: [Phoronix](https://www.phoronix.com/news/MidnightBSD-4.1), [MidnightBSD 4.1 kiadási megjegyzések](https://www.midnightbsd.org/notes/4.1/index.html)
