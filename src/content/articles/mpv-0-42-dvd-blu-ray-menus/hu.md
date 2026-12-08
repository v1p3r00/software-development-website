---
title: "DVD- és Blu-ray-menüket is kezel az mpv 0.42"
description: "A lejátszó DVD-menüket, HDMV és BD-J Blu-ray-menüket, DVD-Audiót és Waylandes HDR-t is kezel."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, linux, nyílt forráskód, videókészítés]
date: 2026-11-05 18:45
---

Megjelent az mpv nyílt forrású médialejátszó 0.42-es verziója, amely kezeli a DVD- és Blu-ray-menüket, a DVD-Audiót, és közvetlenül lejátssza a lemezképeket. A kiadásról Joey Sneddon írt az OMG! Ubuntun 2026. november 5-én, kiemelve, hogy az mpv 0.42 már tud navigálni a DVD-menükben.

## Végre lemezmenük

A menük kezelése sokáig azon kevés dolgok egyike volt, amiért az mpv felhasználóinak más lejátszóhoz kellett fordulniuk. A 0.42 hozza a DVD-menük és mindkét Blu-ray menürendszer kezelését: az egyszerűbb HDMV menükét és a sok kereskedelmi lemezen használt, Java-alapú BD-J rendszerét. A BD-J menükhöz telepített Java kell.

A lejátszó a DVD-Audiót is támogatja, ez egy nagyobb felbontású hanglemez-formátum, és már közvetlenül lejátssza a DVD-k és Blu-ray lemezek `.iso` mentéseit. Sneddon szerint ezeket nem kell előbb csatolni, ami ügyes megoldás.

## Gyorsabb streamelés és Wayland

Az új, libcurl-alapú hálózati háttér HTTP/2-t, HTTP/3-at és kapcsolat-újrahasznosítást hoz. A forrástól függően a streamek gyorsabban indulhatnak vagy simábban futhatnak. A `--tls-verify` beállítás mostantól alapból be van kapcsolva, így a tanúsítványok ellenőrzése külön beállítás nélkül megtörténik.

Linuxos asztalon az mpv Wayland-munkamenet-kezelést kap. Egy ablak a `--wayland-session=` kapcsolóval nevet kaphat, és egy későbbi, azonos nevű ablak átveheti a helyét. A Wayland alatti színkezelés már Vulkan nélkül is működik, és javult a HDR színtér jelzése a közvetlen DRM-kimeneten.

## További változások

A kiadási jegyzék sok más újdonságot is felsorol:

- a YouTube SRV3 feliratformátumának támogatása a subrandr könyvtárral
- Dolby Vision Profile 7 kiegészítő réteg támogatása a gpu-next megjelenítőben
- az MPEG-TS programok és a HLS minőségi változatok kiadásként (edition) választhatók
- lebegő képernyős vezérlő elrendezés a Microsoft Fluent ikonjaival
- jobb kattintásos helyi menü, amely egy új `menu.conf` fájlban állítható
- átdolgozott terminálos videókimenetek a sixel, kitty és tct módokhoz
- D3D11 megjelenítő háttér a libmpv-hez és egy AMD Frame Rate Conversion szűrő
- újraírt hangcsúszás-kiegyenlítés a display-sync módhoz

## Hogyan szerezhető be

A linuxos csomagkészítőknek FFmpeg 6.1 és libplacebo 7.387.0 vagy újabb kell a fordításhoz. Az OMG! Ubuntu szerint az Ubuntu 26.10 felhasználói a külső Fruit APT tárolóból kaphatnak DEB csomagot. A többi rendszerhez készült buildek a projekt GitHub kiadási oldaláról érhetők el.

Akinek még van egy polcnyi lemeze, vagy ISO fájlokba menti őket, annak a frissítés után nem kell egy második lejátszót is telepítve tartania. Az mpv-t önállóan és más alkalmazások lejátszómotorjaként is sokan használják, így az újdonságok tovább terjednek, ahogy ezek a projektek frissülnek.

Erről írt még az [mpv a GitHubon](https://github.com/mpv-player/mpv/releases/tag/v0.42.0).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/mpv-4-20-released), 2026. november 5.
