---
title: "OpenShot 4.3 presúva všetky video efekty na GPU cez Vulkan v Linuxe, macOS aj Windowse"
description: "Bezplatný video editor spracúva 35 efektov a 24 režimov prelínania na GPU cez Vulkan a pridáva GPU kódovanie exportu, GPU inšpektor a lepšie HDR."
cover: "/images/library/lib-creative-video-edit/cover.webp"
coverAlt: "Strižňa videa v rozhlasovej stanici"
coverCredit: "Foto: Joe Mabel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:KEXP_studio_03_-_video_editing_room.jpg"
tags: [it-správy, video, open source]
date: 2026-12-10 07:05
---

Bezplatný open source video editor OpenShot vyšiel vo verzii 4.3 so spracovaním videa akcelerovaným cez Vulkan, ktoré pokrýva všetkých 35 video efektov a 24 režimov prelínania klipov. Vydanie je dostupné pre Linux, macOS aj Windows. Na blogu projektu ho 4. decembra oznámil Jonathan Thomas, tvorca OpenShotu, a 8. decembra oň písal server Phoronix. Okrem GPU spracovania prináša aktualizácia GPU kódovanie pri exporte, GPU inšpektor, GPU akcelerované nahrávanie obrazovky a webkamery a lepšiu prácu s HDR.

„This is the version of OpenShot that existed in my mind when I started the project back in 2008," píše Thomas v oznámení vydania. Ide podľa neho o takú verziu OpenShotu, akú mal v hlave pri štarte projektu v roku 2008.

## Čo mení spracovanie cez Vulkan

S novým reťazcom spracovania môžu operácie ako farebné korekcie, rozmazanie, masky, žiara či odlesk objektívu bežať na grafickej karte bez opakovaného kopírovania snímok späť do systémovej pamäte a opätovného nahrávania výsledkov. OpenShot overí, či je Vulkan dostupný a dá sa inicializovať, a ak nie, vráti sa k spracovaniu na CPU. Používateľ zvolí v Nastaveniach, časť Výkon, možnosť „Automatic (Vulkan)" a môže vybrať aj preferovanú GPU alebo režim kompatibility s CPU.

Obmedzenia existujú. Spracovanie zvuku zostáva na CPU. Prvotné nahratie podkladov, zmenené vrstvy titulkov a softvérovo dekódovaný materiál si stále môžu vyžadovať kopírovanie medzi pamäťou CPU a GPU. Dostupnosť závisí aj od balíka, ovládača, kodeku a hardvéru.

## Výsledky meraní

Hlavným tvrdením je zrýchlenie až 71,4-násobne oproti spracovaniu na CPU. Toto číslo pochádza z jediného efektu, Lens Flare, v rozlíšení 4K: na CPU trvala jedna snímka 160,09 ms, s Vulkanom 2,24 ms. Medián zrýchlenia pri 34 meraných efektoch v 4K bol približne 24-násobný, v rozpätí od 6,8-násobku pri Audio Visualization po 71,4-násobok. Object Mask dosiahol 57,6-násobok a Glow 20,3-násobok. Pri malom náhľade 852 x 480 sa zisky pohybovali od 1,3 do 5,2-násobku.

Testy využili 4K H.264 úryvok z otvoreného filmu „Sprite Fright" na zostave s AMD Ryzen 9 5900XT a NVIDIA RTX 5070. Projekt upozorňuje, že merania sa zbierali v rôznych fázach vývoja, čas exportu sa nemeral a nejde o porovnanie s predchádzajúcou verziou OpenShot 4.1.1. Výsledky sa budú líšiť podľa hardvéru, ovládačov, materiálu a nastavení.

## Ďalšie zmeny vo verzii 4.3

- **GPU inšpektor:** po kliknutí na GPU indikátory pod náhľadom ukáže dekódovanie, vykresľovanie, zobrazenie a kódovanie aj to, kde sa obrázky presúvajú medzi pamäťou GPU a CPU.
- **GPU export:** dialóg exportu sa otvára rýchlejšie, pri nových exportoch uprednostní dostupný GPU kodér a pri každej možnosti zobrazuje označenie CPU alebo GPU.
- **Nahrávanie:** nahrávanie obrazovky a webkamery predvolene používa GPU kódovanie, ak je k dispozícii.
- **HDR:** opravy vyblednutého HDR videa, vyššia presnosť pri 10-bitovom materiáli a lepšie mapovanie tónov HLG a HDR10 do SDR. Plnohodnotná úprava a export v HDR nie sú súčasťou vydania.
- **Obnova:** nový nástroj Repair Project vytvorí samostatnú obnovenú kópiu. Podľa tímu obnovil približne 90 % projektov v testovacej sade skutočných poškodených súborov od používateľov. Automatické ukladanie vo veľkom syntetickom projekte sa skrátilo zo 4,1 na 0,63 sekundy.
- **Strih:** efekt Distort s upraviteľnou mriežkou 4x4, nové predvoľby pohybu a zvukový efekt Pitch Shift až o dve oktávy.

V Linuxe prechádza balík Snap na základ Ubuntu 26.04 s novšími knižnicami FFmpeg, natívnym dekódovaním a kódovaním cez Vulkan a predvolene natívnym Waylandom, pričom X11 zostáva podporovaný. Windows dostáva prenosný režim. Projekt tiež sprísnil spracovanie projektových súborov a schránky proti nebezpečnej deserializácii.

## Čo to znamená pre vás

V spätnej väzbe, ktorú projekt zozbieral k verziám 4.0.1 až 4.1.1, boli rýchlosť a náhľady druhou najčastejšou témou so 63 zmienkami. Presun všetkých efektov na GPU rieši práve toto, ak má váš počítač funkčné ovládače Vulkan. Nový inšpektor tiež uľahčí zistiť, či pomalý náhľad spôsobuje dekódovanie, efekty alebo kódovanie. Ako upozorňujú aj vývojári, zrýchlenia sú merané po efektoch v náhľade, preto sa oplatí sledovať skutočné časy exportu vlastných projektov. OpenShot zostáva bezplatný a financujú ho dary používateľov.

Zdroj: [OpenShot](https://www.openshot.org/blog/2026/12/04/openshot-4-3-vulkan-gpu-acceleration/), [Phoronix](https://www.phoronix.com/news/OpenShot-4.3)
