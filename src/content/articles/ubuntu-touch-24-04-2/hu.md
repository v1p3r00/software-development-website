---
title: "Nyomtatást és notch-támogatást hoz az Ubuntu Touch 24.04-2.0"
description: "A böngészőmotor a Chromium 87-ről a 131-re ugrik."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, mobil, nyílt forráskód]
date: 2026-07-28 18:15
---

Az UBports kiadta az Ubuntu Touch 24.04-2.0-t, az Ubuntura épülő, közösségi fejlesztésű mobil operációs rendszer új verzióját. Az OMG! Ubuntu 2026. július 28-án számolt be róla. A frissítés támogatja a kijelzőbevágásokat és a nyomtatást, sokkal újabb böngészőmotort és képernyőkép-szerkesztőt hoz.

## A fő változások

- Bevágás-támogatás: A kijelző tetején kamerakivágással rendelkező telefonokat, például a Fairphone és a Volla egyes modelljeit, most már helyesen kezeli. A felső panel ikonjai kikerülik a bevágást.
- Nyomtatás: A nyomtatók a Rendszerbeállítások, Nyomtatás menüben állíthatók be. Egy új Print alkalmazás vezeték nélküli nyomtatókra nyomtat. A beállításhoz néhány további letöltés kell, ezért internetkapcsolat szükséges.
- Böngésző: Az alapértelmezett Morph Browser a Chromium 87-es motorról a Chromium 131-esre lép. Így a modern weboldalak és webes alkalmazások sokkal jobban működnek. A Morphban továbbra sincs hardveres gyorsítás, ezért a Netflixhez hasonló szolgáltatások HD-streamje gyengén futhat.
- Widevine: Egyszerűbb lett a sok streamingszolgáltatáshoz szükséges Widevine DRM-modul telepítése. A modul nincs licencelve és jóváhagyva az Ubuntu Touchhoz.
- Képernyőképek: A Lomiri felületen új beépített szerkesztő van a képernyőképek vágásához, forgatásához és színeik állításához.
- OpenStore: Jobb támogatás a régebbi X11-es alkalmazásokhoz.
- Billentyűzet: Sok új emoji és változat.
- Hálózati ikon: A vezetékes kapcsolatok is megjelennek, ami akkor hasznos, ha a telefon monitorhoz és billentyűzethez van dokkolva.

## Miért volt ilyen régi a böngésző

Az UBports egy tavalyi blogbejegyzésben elmagyarázta, hogy a Qt 5-ről a Qt 6-ra való átállás nehéz volt. Az újabb Chromium-motornak több tárhely is kell. A böngésző frissítése az egyik oka annak, hogy ez a kiadás több rendszertárhelyet igényel.

## Nem minden telefon frissíthet azonnal

Mivel az új verziónak több rendszertárhely kell, nem minden, 24.04-1.3-at futtató eszköz frissíthet rögtön. A Fairphone 4 és 5, a Volla telefonok és a Xiaomi Poco X frissíthető. Az UBports szerint azon dolgoznak, hogy minél több eszközre eljusson a frissítés. A 24.04-2.0 telepítése előtt a felhasználóknak a 24.04-1.4-et kell feltenniük, egy kis átmeneti frissítést, amely lehetővé teszi a rendszerpartíció átméretezését.

## Mi következik

Az UBports azon dolgozik, hogy az Ubuntu Touch az Ubuntu 26.04 LTS-re épüljön. Az Ubuntu Touch a Canonical saját telefonos projektjeként indult. Miután a Canonical 2017-ben felhagyott vele, az UBports átvette, és közösségi projektként tartja életben, főleg azoknak, akik nem Androidra épülő linuxos telefont szeretnének.

Erről írt még a [CNX Software](https://www.cnx-software.com/2026/07/28/ubuntu-touch-24-04-2-0-updates-morph-browser-adds-notch-and-printing-support-and-more/).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/ubuntu-touch-2404-2-update), 2026. július 28.
