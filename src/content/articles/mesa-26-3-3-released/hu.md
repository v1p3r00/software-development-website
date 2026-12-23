---
title: "Közel 300 javítással jött ki a Mesa 26.3.3, talán a projekt eddigi legnagyobb stabil kiadása"
description: "A linuxos grafikus meghajtócsomag hibákat javít a Counter-Strike 2-ben, az ARC Raidersben és a Crimson Desertben. A következő verzió december 30-án jön."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Asztali számítógép videokártyája"
coverCredit: "Fotó: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-hírek, linux, graphics]
date: 2026-12-23 07:19
image: /articles/mesa-26-3-3-released/share-hu.jpg
---

December 22-én megjelent a Mesa 26.3.3, közel 300 javítással a Linuxon használt nyílt forráskódú grafikus meghajtókhoz. Dylan Baker kiadásfelelős szerint ez lehet a Mesa valaha volt legnagyobb stabil kiadása. Hibajavító verzióról van szó, nagy újdonságot tehát ne várj tőle.

A Mesa tartalmazza azokat a meghajtókat, amelyeket a legtöbb linuxos gép AMD és Intel grafikához használ, de van benne Apple-, Raspberry Pi- és más hardverekhez való meghajtó is. Javítókiadás általában kéthetente érkezik.

## Mekkora ez a frissítés

Baker a GamingOnLinux által idézett bejelentésben azt írja, hogy a közel 300 javításba a stabil ág karbantartásához tartozó technikai módosításokat még bele sem számolták. Összehasonlításul: az előző, 26.3.2-es verzióról a Phoronix azt írta, hogy több tucat meghajtójavítás van benne. Baker szerint idén egyetlen meghajtó sem maradt ki a hibajavításokból.

## Játékok, amelyeknek jobban kell futniuk

A felsorolt javítások közül több az Intel grafikát érinti:

- **Crimson Desert:** Lunar Lake chipeken csak egyszínű téglalapok jelentek meg.
- **ARC Raiders:** Meteor Lake gépeken sárga képhiba volt, amely a Mesa 26.3.1-gyel jelent meg.
- **Counter-Strike 2:** Tiger Lake rendszereken lefagyhatott a grafikus chip.
- **Dune: Awakening:** hibás volt a terep az újabb Intel grafikákon, például az Arc B570-en.

Ha a Minecraftot Sodium vagy Embeddium moddal játszod, téged egy memóriahiba javítása érinthet a Direct3D 12-es meghajtóban. A modok tömörített vertexformátuma mellett gyorsan nőtt a memóriahasználat.

## Javítások a játékokon túl

A listán szerepel a Blender vonalrajzolása AMD-kártyákon, az mpv és az FFmpeg videólejátszása Apple-hardveren, és egy képhiba a Vulkanon keresztüli H.264-kódolásban. Javult a Raspberry Pi 5 meghajtója, a szoftveres megjelenítés és a Rusticl, a Mesa OpenCL-megvalósítása is.

A Phoronix kiemeli a NIR sok módosítását. Ez az a közös réteg, amely a shaderkódot előkészíti a meghajtóknak, ezért egy itteni javításból egyszerre több meghajtó is profitálhat.

A lezárt hibajegyek közül tíz bizalmas, a tartalmuk nem nyilvános. A GamingOnLinux egyik olvasója rákérdezett, nem biztonsági hibákról van-e szó. A cikk erre nem ad választ.

## Mi következik

A Mesa 26.3.4 december 30-ra várható, ez lesz az év utolsó kiadása. A 26.3-as sorozat 2027. február 24-ig tart, akkorra tervezik az utolsó, 26.3.8-as verziót. A Mesa 27.0 első kiadásra jelölt változata január 27-én jöhet, a kész verzió pedig február második felében, ha a tesztelés jól halad.

## Mit jelent ez neked

Ha gördülő kiadású disztribúciót, például Arch Linuxot használsz, a frissítés általában a szokásos rendszerfrissítéssel érkezik. A fix kiadású disztribúciók gyakran régebbi Mesát tartanak meg, ezért nézd meg, mit kínál a tiéd, mielőtt külön csomagforrást adsz hozzá.

Akkor nyersz vele a legtöbbet, ha a fenti játékok valamelyikét Intel grafikán futtatod, vagy egy friss frissítés óta képhibákat látsz. Ha minden működik, nem kell sietned. A Flatpak-alkalmazások, köztük a Steam Flatpak-változata, saját Mesát használnak, azt külön kell frissítened. Az NVIDIA zárt meghajtója nem része a Mesának.

Források: [Phoronix](https://www.phoronix.com/news/Mesa-26.3.3-Released), [GamingOnLinux](https://www.gamingonlinux.com/2026/12/mesa-26-3-3-linux-graphics-drivers-out-now-as-possibly-the-largest-mesa-stable-release-ever/)
