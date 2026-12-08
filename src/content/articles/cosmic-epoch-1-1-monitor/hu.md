---
title: "Rendszerfigyelőt kapott a COSMIC Epoch 1.1"
description: "A COSMIC Monitor az Iced eszközkészlettel készült."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, asztali környezet, nyílt forráskód]
date: 2026-06-24 01:15
---

A System76 kiadta a COSMIC Epoch 1.1.0-t, Rust nyelven írt asztali környezetének első funkciófrissítését, amelynek legfontosabb újdonsága egy saját rendszerfigyelő. Az OMG! Ubuntu 2026. június 23-án arról írt, hogy a frissítés már érkezik a felhasználókhoz.

## COSMIC Monitor

Az új COSMIC Monitor az Iced eszközkészlettel és vezérlőelemkészlettel készült, akárcsak az asztali környezet többi alapalkalmazása. A Pop!_OS 24.04-ben a GTK-alapú GNOME System Monitort váltja alapértelmezett rendszerfigyelőként. Aki a régit szereti, továbbra is telepítheti a GNOME System Monitort.

A váltás folytatja a COSMIC útját a kölcsönvett GNOME-alkalmazásoktól a saját, egységes megjelenésű és közös kódbázisú eszközök felé.

## Teljesítmény és asztali változások

A cosmic-comp kompozitor olyan módosításokat kapott, amelyek megakadályozzák a fokozatos lassulást és a növekvő processzorhasználatot a hosszan futó munkameneteknél. Ez azoknak segít, akik napokig kijelentkezés nélkül használják a gépüket.

További változások:

- Az egyéni háttérképmappák rekurzív átvizsgálása, így az almappákban lévő képeket is megtalálja.
- Nevek a rögzített munkaterületekhez, a konfigurációs fájlban megadva.
- A Wayland pointer-warp-v1 protokoll támogatása.

## COSMIC Files és ikonok

A fájlkezelő a rendezési műveletekhez Unicode-karakterek helyett rendes ikonokat mutat, támogatja a Page Up és Page Down navigációt, és jobban kezeli a fájltípusokhoz rendelt alkalmazásokat. Új fájltípus-ikonok jelentek meg a PDF- és ePub-fájlokhoz, a futtatható fájlokhoz és a fejlesztői fájlokhoz, például a .css és .json fájlokhoz.

Több hiba is javult. A képernyőn megjelenő kijelzés most akkor is látszik, ha a bemeneti és kimeneti hangerő azonos, az OpenVPN-importálás kezeli a nem fájl típusú URL-eket, a képernyőfelvételi párbeszédablak pedig az XDG portálokon át jobb kimeneti elrendezést kapott.

## Verziószámok

A fejlesztők megmagyarázták az új számozást: rendszeresen növelni fogják a második verziószámot, hogy szükség esetén két kiadás között javítóverziókat is kiadhassanak. A gyakorlatban az 1.1 az első a COSMIC első stabil változata utáni rendszeres alkiadások sorában.

## Elérhetőség

A Pop!_OS 24.04 LTS felhasználói a szokásos szoftverfrissítésként kapják meg. Az OMG! Ubuntu szerint az Ubuntu 26.04 LTS-hez készült nem hivatalos COSMIC PPA hamarosan frissül, dátumot nem közöltek. A kiadási jegyzék a [GitHubon](https://github.com/pop-os/cosmic-epoch/releases/tag/epoch-1.1.0) olvasható.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/cosmic-desktop-update-system-monitor), 2026. június 24.
