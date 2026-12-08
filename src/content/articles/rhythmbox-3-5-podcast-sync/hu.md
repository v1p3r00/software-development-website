---
title: "Alkalmazások között szinkronizálja a podcastokat a Rhythmbox 3.5"
description: "Ez a zenelejátszó első nagy kiadása kilenc hónap után."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, linux, nyílt forráskód, hang]
date: 2026-08-05 19:45
---

Megjelent a Rhythmbox 3.5.0, a GNOME asztal régóta használt zenelejátszója. Ez közel egy évtized óta az első új fő sorozat, a 2016-ban kezdődött 3.4.x kiadások után. Az OMG! Ubuntu 2026. augusztus 5-én írt róla, és több mint kilenc hónap óta az első nagy frissítésnek nevezte. A leglátványosabb újdonság a podcastok szinkronizálása.

## Podcastok, amelyek követnek

Egy új podcastbővítmény a gpodder.net API-ját használja a feliratkozások és a lejátszási számok szinkronizálására más alkalmazásokkal. Saját üzemeltetésű szerverekkel működik, például az oPodSync-kel vagy a PinePodsszal, így a feliratkozások és a hallgatási előrehaladás összhangban tartható az alkalmazások között, például a laptopon futó Rhythmbox és egy telefonos podcastalkalmazás között. A Podcastok oldal epizódlistája már mutatja, mely epizódokat hallgatták meg, és a podcastértesítéseket is újratervezték.

## Dalszövegek és lejátszás

A Song Lyrics bővítmény alapból az lrclib.net ingyenes, nyílt dalszöveg-adatbázisából tölti le a szövegeket. A zene melletti .lrc fájlokból és az .ogg fájlokba ágyazott szövegekből is tud olvasni, utóbbihoz GStreamer 1.25.90 vagy újabb kell.

A háttérben mostantól a többfolyamos lejátszási motor az alapértelmezett a régi xfade helyett. Minden szám saját GStreamer-csővezetéket kap, a keverést pedig a rendszer hangszervere, a PipeWire vagy a PulseAudio végzi. Ez a motor a 3.4.9-ben jelent meg opcióként. A kiadás a 2038-as problémára készülve javítja a 32 bites időkezelést, és különféle hibajavításokat és csomagolási frissítéseket is hoz.

## Hogyan lehet hozzájutni

A forráskód a GNOME GitLabján érhető el, de az OMG! Ubuntu nem tudta lefordítani Ubuntu 26.04 LTS-en. A Flathubon van Flatpak, egyelőre nem ellenőrzöttként jelölve. Az Ubuntu saját tárolójában lévő változat az asztalhoz igazított felületi módosításokat tartalmaz, és a frissítése időbe telik.

## Miért fontos

A Rhythmbox több mint 20 éve része a GNOME-nak, és még mindig sok disztribúció része, köztük az Ubuntué. A fejlesztés évekig lassult, így egy új fő sorozat olyan modern funkciókkal, mint a nyílt podcastszinkron és a szinkronizált dalszövegek, azt mutatja, hogy a projekt él. Az olyan nyílt szabványok, mint a gpodder.net és az lrclib.net, a kereskedelmi streamingplatformoktól is függetlenebbé teszik a felhasználókat.

Erről írt még a [Linuxiac](https://linuxiac.com/rhythmbox-3-5-music-player-arrives-after-nearly-a-decade-in-the-3-4-series/).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/rhythmbox-3-5-podcast-sync), 2026. augusztus 5.
