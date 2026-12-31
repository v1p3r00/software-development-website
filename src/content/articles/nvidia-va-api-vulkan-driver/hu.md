---
title: "Nyílt forráskódú, Vulkanra épülő VA-API videodrivert adott ki az NVIDIA"
description: "A projekt a VA-API-t használó linuxos programokat köti össze a Vulkan Videóval. FFmpeggel és Chromiummal is működik, és nem csak NVIDIA-kártyákhoz jó."
cover: "/images/library/lib-creative-video-edit/cover.webp"
coverAlt: "Vágószoba egy rádióállomáson"
coverCredit: "Fotó: Joe Mabel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:KEXP_studio_03_-_video_editing_room.jpg"
tags: [it-hírek, linux, open-source]
date: 2026-12-31 07:11
image: /articles/nvidia-va-api-vulkan-driver/share-hu.jpg
---

Nyílt forráskódú drivert tett közzé az NVIDIA, amellyel a kártyái a VA-API-t is támogatják. Ezt a felületet sok linuxos program használja arra, hogy a videók lejátszását és kódolását a grafikus chipre bízza. A Phoronix 2026. december 30-án számolt be róla, és azt írta, hogy a kód az előző héten, bejelentés nélkül jelent meg. A projekt az FFmpeg videóeszközzel és a Chromiummal is működik, amelyre a Chrome is épül.

## Évek óta hiányzott

Ha a videót a grafikus chip dolgozza fel, a processzornak kevesebb a dolga. A laptop kevésbé melegszik, tovább bírja az akkumulátora, és a nagy felbontású videó is simábban fut.

Linuxon a többi grafikus chip nyílt driverei ezt a VA-API-n keresztül kínálják. Az NVIDIA a saját útját járta a VDPAU, az NVENC és az NVDEC felülettel, újabban pedig a Vulkan Videóval. Az a program, amely csak a VA-API-t ismerte, nem érte el az NVIDIA-kártyák videós hardverét.

A hiányt önkéntesek pótolták az nvidia-vaapi-driver nevű projekttel, amely a VA-API-hívásokat az NVDEC-re fordítja le. Ennek főleg a Firefox-felhasználók vették hasznát. A közösségi driver ma is aktív, a 0.0.18-as verzió további javításokat és Chrome-ban, Chromiumban működő dekódolást hozott.

## Miben más az új driver

Az új driver magától az NVIDIA-tól származik, és más úton jár. A VA-API-hívásokat a Vulkan Videóra fordítja le, amely a gyártófüggetlen Vulkan grafikus szabvány videós része.

Emiatt nem kötődik az NVIDIA hardveréhez. A Phoronix szerint más olyan Vulkan-driverekkel is működhet, amelyek támogatják a videós kiterjesztéseket. Így egyetlen fordítóréteg több gyártó chipjeit is kiszolgálhatná.

A kód az NVIDIA Vulkan-videós mintagyűjteményének egyik külön ágában található a GitHubon. A cikk nem sorolja fel a támogatott videóformátumokat, a szükséges driververziót vagy a kártyákat, és sebességmérést sem közöl. Az sem derül ki belőle, hogy a driver bekerül-e az NVIDIA szokásos linuxos csomagjába.

## A programok is a Vulkan felé mennek

Van olyan szoftver, amely kihagyja a fordítást. A Firefox 153 júliusban [Vulkan-alapú videódekódolást kapott az NVIDIA-kártyákhoz](/hu/articles/firefox-vulkan-video-nvidia/), igaz, a megjelenéskor alapból ki volt kapcsolva. Az új driver azoknál a programoknál a leghasznosabb, amelyek csak a VA-API-t ismerik, és talán soha nem írják át őket.

## Mit jelent ez neked

Ha NVIDIA-kártyával linuxozol, nincs miért sietned. A kód egyelőre fejlesztőknek és tesztelőknek való, és magadnak kell lefordítanod.

- **A mindennapi videózáshoz** maradj a közösségi drivernél vagy a Firefox Vulkan-beállításánál, amíg a disztribúciók csomagként nem kínálják az újat.
- **Ha kipróbálnád,** tartalék gépen vagy külön telepítésen tedd, és hasonlítsd össze a processzor terhelését a driverrel és nélküle.
- **Ha videós szoftvert fejlesztesz,** érdemes követned a projektet, mert egy VA-API-s program így külön kód nélkül is futhatna NVIDIA-kártyán.

Forrás: [Phoronix](https://www.phoronix.com/news/NVIDIA-VA-API-On-Vulkan), [Phoronix a közösségi driverről](https://phoronix.com/news/NVIDIA-VA-API-Driver-0.0.18)
