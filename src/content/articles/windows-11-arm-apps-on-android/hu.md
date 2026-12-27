---
title: "A PocketNT root és virtuális gép nélkül futtat Windows 11 Arm-programokat androidos telefonon"
description: "A nyílt forráskódú alkalmazással egyes telefonokon elindul a Notepad++, a 7-Zip és az Edge. Nagyon korai verzió, lassú grafikával és hiányos védelemmel."
cover: "/images/library/lib-mobile-android/cover.webp"
coverAlt: "Három androidos okostelefon"
coverCredit: "Fotó: Samsung Galaxy Note 10 & Google / Wikimedia Commons, CC BY 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Android_phones.jpg"
tags: [it-hírek, software, android, windows-11]
date: 2026-12-27 07:21
image: /articles/windows-11-arm-apps-on-android/share-hu.jpg
---

A PocketNT nevű új, nyílt forráskódú alkalmazás közvetlenül androidos telefonon futtat Windows 11-es programokat. Nem kell hozzá root, virtuális gép vagy emuláció. Az Everett néven ismert fejlesztő december 25-én adta ki az első nyilvános verziót, amelyet órákon belül két frissítés követett, írta a Notebookcheck.

Csak az Arm processzorra készült programokkal működik, a telefonokban is ilyen chip van. Az Intel és AMD gépekre írt szokásos Windows-programok nem futnak, és Everett nem is tervezi a támogatásukat.

## Hogyan működik

Egy Windows-program a rendszer magjától, a kerneltől kér fájlt, memóriát vagy ablakot a képernyőn. Ezt a szerepet veszi át a PocketNT. A programot és a Microsoft saját rendszerfájljait androidos folyamatként tölti be, és válaszol a kéréseikre.

A telefon chipje közvetlenül érti az Arm-programokat, ezért semmit sem kell átfordítani. Everett szerint az ötletet az iDroid adta, amely iOS-es szoftvereket visz Androidra.

Az alkalmazásban nincsenek Windows-fájlok. A 0.1.2-es verzió a Microsofttól tölti le a Windows 11 Pro Arm-változatát, amely angolul nagyjából 4,5 GB.

## Mi fut és hol

A kiadási jegyzetek szerint a Notepad++, a 7-Zip, a PuTTY, a PowerShell és a Microsoft Edge működik. Everett csak egy Pixel 10 Prón és egy Android-emulátorban tesztelt. A felhasználók tapasztalatai vegyesek:

- Galaxy S25: minden működött, amit a tulajdonos kipróbált.
- Xiaomi 14: egy tulajdonos szerint szintén jól futott.
- Poco X7 Pro: erősen akadozott, néha lefagyott.
- Redmi Note 9 Pro Max: csak üres kék képernyő jelent meg.

Egy másik beszámoló szerint az Edge körülbelül 20 másodperc alatt nyílt meg. A Galaxy, a Xiaomi és a Poco telefonon a grafikus chip nem volt használható, ezért mindent a processzor rajzol. A 3D-s programok emiatt lassabbak.

## Mi hiányzik

A Microsoft Store alkalmazásai és a Windows Gépház nem működnek, és sok Arm-program sem indul még el.

A legfontosabb a biztonság. A Windows rendesen elválasztja egymástól a programokat, a PocketNT viszont ezt nem kényszeríti ki. A fejlesztő azt tanácsolja, hogy ne futtass benne olyan szoftvert, amelyben nem bízol.

A futtatáshoz 64 bites Arm chip, Android 12 vagy újabb, nagyjából 11 GB szabad hely és Windows 11-licenc kell. A 16 KB-os memórialapokat használó telefonokon nem indul el.

## Mit jelent ez neked

Ez most kísérletezni való, lehetőleg egy tartalék telefonon. A PocketNT-ben futó Edge-ben ne lépj be a bankodba vagy a munkahelyi fiókodba, mert hiányzik a PC-n megszokott védelem. Az alkalmazást csak a fejlesztő hivatalos oldaláról töltsd le.

Ha utazás közben egy konkrét Windows-programra van szükséged, ma megbízhatóbb a távoli kapcsolat a saját gépedhez. Azon az Intelre és AMD-re írt programok is futnak.

Az ötletet így is érdemes figyelni. Sok telefon köthető monitorhoz és billentyűzethez, és ha elfut rajta néhány asztali program, rövid utakon kiválthat egy laptopot. A következő fontos lépés a működő grafikus gyorsítás és a több elinduló program lenne.

Forrás: [Notebookcheck](https://www.notebookcheck.net/Open-source-app-runs-Windows-11-Arm-programs-on-Android-phones-without-emulation-or-root.1488678.0.html)
