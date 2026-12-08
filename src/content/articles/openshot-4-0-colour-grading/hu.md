---
title: "Színkorrekciót és felvételi panelt hoz az OpenShot 4.0"
description: "A nyílt forrású videószerkesztő Qt 6-ra váltott, és hangot meg képernyőt is tud rögzíteni."
cover: "/images/library/lib-creative-video-edit/cover.webp"
coverAlt: "Vágószoba egy rádióállomáson"
coverCredit: "Fotó: Joe Mabel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:KEXP_studio_03_-_video_editing_room.jpg"
tags: [it-hírek, kreatív eszközök, videókészítés, nyílt forráskód]
date: 2026-08-31 01:45
---

Megjelent az OpenShot 4.0. Az ingyenes, nyílt forráskódú videószerkesztő Qt 6-ra viszi át a felületét, és színkorrekciós eszközöket, új felvételi panelt, MI-alapú hangfeldolgozási munkafolyamatokat és több új effektust hoz. Az OMG! Ubuntu 2026. augusztus 31-én számolt be a kiadásról.

## Színkorrekció

A legnagyobb újdonság a színkorrekció. Az OpenShot 4.0 új színeffektust és külön Színek nézetet kapott videómérőkkel, görbeszerkesztéssel, színkerekekkel és LUT-támogatással, vagyis kész színhangulatot alkalmazó keresőtáblákkal. Eddig az OpenShot színkezelése alapvető beállításokra korlátozódott, így sok felhasználónak más programra kellett váltania ehhez a lépéshez.

## Felvételi panel

Az új felvételi panel kezeli a bemeneti eszközöket, mutatja a hangszinteket, és rögzít mikrofonról, képernyőről vagy webkameráról, akár több forrásból egyszerre. A klipek már felvétel közben megjelennek az idővonalon, és a végén importálódnak. Így az OpenShot hasznosabb oktatóvideókhoz, játékklipekhez és beszélő fejes videókhoz.

## MI-funkciók és effektusok

Az OpenShot négy új ComfyUI hangfeldolgozási munkafolyamatot kapott: zajszűrést, beszédjavítást, hangfelbontás-növelést és alapvető javítást. A helyi MI-effektusok párbeszédablakai mostantól mutatják a modellek letöltési állapotát, az Object Mask effektus pedig élő előnézetet kapott modell- és minőségi beállításokkal.

Az új effektusok között van a Shadow, a Glow, a Displacement Map és a Film Grain, valamint egy Audio Visualization effektus, amely hullámformát, sávokat, spektrumot vagy más animációt helyez a klipre. Új kameramozgás- és animációs előbeállítások, TikTok, Snapchat és más közösségi platformok exportbeállításai, valamint csúcs- és RMS-opciókkal ellátott hullámforma-kijelzés is érkezett.

## Új felületi alap

A Nézet menüből az Egyszerű, a Színek és a Felvétel nézet érhető el. A régi Haladó nézet megszűnt, a felhasználók saját munkaterület-elrendezéseket menthetnek. A Qt 6-ra váltás nem változtat a felület kinézetén, de jobb Wayland-támogatást, megbízhatóbb tört skálázást és jobb képernyőrögzítést hoz Linuxon. Az OMG! Ubuntu tesztelője szerint ez az első OpenShot verzió, amely nem omlott össze a tesztelés során, de hozzáteszi, hogy másoknál az eredmény eltérhet.

## Hogyan szerezhető be

Windowsos, macOS-es és linuxos (AppImage) telepítők a [GitHub kiadási oldalon](https://github.com/OpenShot/openshot-qt/releases/tag/v4.0.0) érhetők el. Az Ubuntuhoz készült OpenShot PPA várhatóan nem sokkal a bejelentés után frissül.

## Miért fontos

Linuxon kevés a kezdőbarát videószerkesztő, és az OpenShot régóta közéjük tartozik, bár stabilitása miatt gyakran érte kritika. A színkorrekció és a képernyőfelvétel két fontos hiányt pótol, így egyszerű projektekhez a felhasználóknak talán nem kell nehezebb szerkesztőre, például a Kdenlive-ra vagy a DaVinci Resolve-ra váltaniuk.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/openshot-4-0-release), 2026. augusztus 31.
