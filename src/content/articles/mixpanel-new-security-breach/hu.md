---
title: "Újabb, ügyfeleket is érintő incidenst jelentett a Mixpanel"
description: "A támadók egy külső szoftver hibáján keresztül jutottak be az analitikai platformra."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Lakat és lánc egy régi ajtón"
coverCredit: "Fotó: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-hírek, biztonság, adatszivárgás]
date: 2026-12-05 22:45
---

A Mixpanel termékanalitikai cég új biztonsági incidenst jelentett be: a támadók hozzáfértek a rendszereihez, és ez az ügyfelek egy részét érintette. A BleepingComputer 2026. december 5-én írt a bejelentésről, miután a Mixpanel aznap, pénteken biztonsági közleményt adott ki. Az incidens ugyanazon a héten kezdődött.

## Hogyan jutottak be

A Mixpanel szerint a probléma egy harmadik féltől származó, nyílt forráskódú szoftver sebezhetőségéből ered, amelyet a cég webes alkalmazása használ. A cég nem nevezte meg a szoftvert vagy a hibát, CVE-szám sem jelent meg. A BleepingComputer kérdéseire nem válaszolt.

Azt sem közölte, hogy loptak-e el adatot, és hogy hány ügyfelet érint az eset.

## Mit változtatott a Mixpanel

A közlemény szerint a Mixpanel befoltozta a sebezhetőséget és kizárta a támadókat. Ezután több olyan lépést tett, amelyet az ügyfelek is érezni fognak:

- minden felhasználót kiléptetett, és lecserélte a belső hitelesítő adatokat
- kikapcsolta a projekt API-titkos kulcsos hitelesítését az export és lekérdező API-knál, ezek most csak szolgáltatásfiókot fogadnak el
- visszavonta a harmadik féltől származó alkalmazások OAuth-hozzáférését
- törölte a gyorsítótárazott tartalmat

Az érintett ügyfeleket közvetlenül értesítette. Arra figyelmeztette őket, hogy legyenek óvatosak a hitelesítő adatokat vagy fizetést kérő adathalász levelekkel, amelyek gyakran követik egy incidens nyilvánosságra kerülését.

## Második eset körülbelül egy éven belül

Nem ez a Mixpanel első incidense. 2025 novemberében egy SMS-es adathalász támadás után történt betörés, amely több ügyfelét is érintette, köztük az OpenAI-t és a CoinTrackert. 2025 decemberében a ShinyHunters zsarolócsoport korábbi analitikai adatokkal, amelyek állítása szerint a Mixpaneltől származtak, a PornHubot zsarolta. A Mixpanel vitatta, hogy ezek az adatok a novemberi betörésből származnának.

## Mit tegyenek az ügyfelek

A Mixpanelt használó csapatoknak újra be kell jelentkezniük, a projekt API-titkokat használó szkripteket szolgáltatásfiókra kell átállítaniuk, és újra össze kell kötniük az OAuth-ra épülő külső alkalmazásokat. Érdemes a saját naplókban is szokatlan exportokat keresni az incidens idejéből. Mivel az analitikai eszközök a végfelhasználók viselkedéséről tárolnak adatokat, egy ilyen szolgáltatónál történt betörés messze túlnyúlhat a közvetlen ügyfeleken. Amíg a Mixpanel nem mondja meg, mit vittek el, ha egyáltalán vittek, az ügyfeleknek a legrosszabbra kell készülniük.

Forrás: [BleepingComputer](https://www.bleepingcomputer.com/news/security/mixpanel-discloses-new-security-breach-impacting-customers/), 2026. december 5.
