---
title: "ProRes és DNxHR kódolót kapott a HandBrake 1.11"
description: "A videókonverter mostantól MOV fájlokat is ír."
cover: "/images/library/lib-creative-video-edit/cover.webp"
coverAlt: "Vágószoba egy rádióállomáson"
coverCredit: "Fotó: Joe Mabel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:KEXP_studio_03_-_video_editing_room.jpg"
tags: [it-hírek, kreatív eszközök, videókészítés, nyílt forráskód]
date: 2026-03-09 04:45
---

Megjelent a HandBrake 1.11.0, a szabad és nyílt forrású videóátkódoló első nagy kiadása 2026-ban, amely Apple ProRes és Avid DNxHR kódolót, valamint MOV kimenetet hoz. Az OMG! Ubuntu 2026. március 9-én számolt be a kiadásról. A frissítés új AMD AV1 hardveres kódolót és jobb archiválási lehetőségeket is tartalmaz.

## Először vágóformátumok

A HandBrake régóta a videók megtekintésre és megosztásra szánt tömörítésére koncentrál, olyan kodekekkel, mint a H.264, a H.265 és az AV1. Az 1.11-es verzió két, vágási munkafolyamatokhoz szánt „Production" kódolót ad hozzá: a Production ProRest és a Production DNxHR-t. A ProRes az Apple köztes kodekje, amelyet széles körben használnak a Final Cut Próban és profi kamerákon, a DNxHR pedig az Avid megfelelője, amely az Avid Media Composer és a DaVinci Resolve munkafolyamataiban gyakori.

Mindkét kódoló normál, nagy minőségű és proxy beállításokat kínál legfeljebb 4K felbontásig. A proxyk a felvételek könnyű másolatai, amelyekkel a vágók lassabb gépeken dolgoznak, majd a végső exportnál visszaváltanak a teljes minőségű fájlokra. A ProRes-támogatás az FFmpeg libavcodec könyvtárának ProRes kódolójából származik.

Mindkét formátum MOV konténerbe írható, amelyet a HandBrake ebben a kiadásban támogat először.

## Hardveres AV1 AMD-n

Egy új, 4K-s beállítással rendelkező AMD VCN AV1 10 bites kódoló az AMD Radeon 9000-es és újabb videokártyákat célozza. A 7000-es sorozaton is fut, de a kiadási jegyzetek szerint egy hardveres korlát miatt a kimeneti méret hibás lehet.

## Jobb archiválás

A veszteségmentes FFV1 kodekre épülő Preservation beállítások FLAC (veszteségmentesen tömörített) és PCM (tömörítetlen) hangot is kaphatnak. Az FFV1 videó mostantól MKV mellett MP4 fájlban is tárolható.

## Linuxos változások

- a Flatpak változat a sandbox portálkezelőin keresztül meg tudja nyitni a kész fájlokat az alapértelmezett alkalmazásokban, így a VLC-ben való megnyitás már nem hiúsul meg csendben
- az összegző oldalon gombokkal lehet léptetni az előnézeti képkockákat
- jobb fájlméret-megjelenítés
- javított lemezterület-ellenőrzés
- a felület nyelve a rendszer nyelvétől függetlenül választható

## Egyéb változások

A HandBrake 1.11 frissíti a könyvtárait: FFmpeg 8.0.1, libdav1d 1.5.3 és SVT-AV1 4.0.1. Windowson a .NET 8 helyett a .NET Desktop Runtime 10.0.x kell, így ha a frissítés után nem indul a HandBrake, valószínűleg a hiányzó futtatókörnyezet az oka. macOS-en vegyes javítások, értesítési hangok előtérben futó HandBrake esetén, és középen rövidülő fájlnevek a sorban.

## Telepítés Ubuntura

Az OMG! Ubuntu a Flathub hivatalos Flatpak csomagját ajánlja, amely automatikusan frissül, bár az új verziók néhány nap késéssel jelenhetnek meg. Az oldal nem javasolja az Ubuntu App Centerben kínált nem hivatalos snapet, amelyet 2019 óta nem frissítettek.

## Miért fontos

A ProRes és DNxHR támogatásával a HandBrake már nem csak megtekintésre, hanem vágásra is elő tudja készíteni a felvételeket, így az ingyenes eszköz hasznosabbá válik azoknak a linuxos és windowsos vágóknak, akiknek fizetős szoftver nélkül kellenek ezek a formátumok.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/handbrake-update-prores-encoding), 2026. március 9.
