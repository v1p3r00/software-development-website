---
title: "Vulkan-alapú videódekódolást kap Nvidia kártyákon a Firefox 153"
description: "Alapból ki van kapcsolva, két about:config beállítással kapcsolható be."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Az Nvidia székháza a kaliforniai Santa Clarában"
coverCredit: "Fotó: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-hírek, linux, nyílt forráskód, grafika]
date: 2026-07-01 17:15
---

A Firefox Vulkanon keresztüli hardveres videodekódolást kap, és ebből a NVIDIA videokártyát használó Linux-felhasználók profitálhatnak a legtöbbet. Az OMG! Ubuntu 2026. július 1-jén arról számolt be, hogy a funkció a július 21-én érkező Firefox 153-ban jelenik meg. Kezdetben alapból ki van kapcsolva, de kézzel bekapcsolható, és a béta és nightly változatokban már most kipróbálható.

## Milyen problémát old meg

A hardveres videodekódolás a videó kibontásának munkáját a processzorról a grafikus chipre helyezi át. Ez csökkenti a processzor terhelését, laptopon kíméli az akkumulátort, és nagy felbontásnál is egyenletes lejátszást biztosít. Linuxon a Firefox erre a VA-API-t használja, egy olyan felületet, amelyet az Intel és az AMD illesztőprogramjai jól támogatnak. A NVIDIA zárt illesztőprogramja natívan nem támogatja a VA-API-t, és a Firefox jelenleg minden NVIDIA eszközön kikapcsolja a hardveres dekódolást Linuxon.

A szokásos kerülőút az nvidia-vaapi-driver volt, egy közösségi projekt, amely a VA-API hívásokat a NVIDIA saját dekódoló felületére fordítja. Az OMG! Ubuntu szerint az új Vulkan-út megkíméli a NVIDIA-felhasználókat ennek a csomagnak a kézi beállításától.

## Hogyan működik

A Vulkan Video a Vulkan grafikus API gyártófüggetlen kiterjesztése videókódoláshoz és -dekódoláshoz. Nem NVIDIA-specifikus, vagyis ugyanez a kódút más GPU-kon is működhet, ha az illesztőprogramjuk támogatja. A Firefox megvalósítása az FFmpeg Vulkan-dekódolási támogatására épül, arra a médiakönyvtárra, amelyet már most is használ.

A munka eredetileg Arm és beágyazott GPU-kat célzott. Egy Bugzilla-jelentést old meg a 64 bites Arm Linuxon hiányzó hardveres dekódolásról. Egy kapcsolódó követőjegy a NVIDIA DGX Sparkot érinti, amelynek GB10 chipje nem támogatja a VA-API-t és a V4L2-t.

## Hogyan próbálható ki

A funkcióhoz NVIDIA 595-ös vagy újabb illesztőprogram kell. Bekapcsolásához nyisd meg az about:config oldalt, állítsd igazra ezt a két beállítást, és indítsd újra a Firefoxot:

- media.hardware-video-decoding-vulkan.enabled
- media.hardware-video-decoding-vulkan.direct-export.enabled

Teszteléshez játssz le egy támogatott formátumú videót. Az OMG! Ubuntu szerint bármi H.264-es biztos választás. Az olyan eszközök, mint az nvtop, megmutatják, aktív-e a GPU videodekódere.

Hivatalos kompatibilitási lista nincs. A Firefox a funkció első bekapcsolásakor ellenőrzi a GPU Vulkan-támogatását.

## Ismert hibák

Néhány kétgrafikus laptopot használó felhasználó arról számol be, hogy a különálló NVIDIA chip feleslegesen felébred, ami lejátszás közben munkaterület-váltáskor rövid akadást okoz. Részben ezért indul a funkció kézi bekapcsolással.

## Mi következik

A Mozilla nem közölte, mikor lesz a Vulkan-dekódolás alapból bekapcsolva. Akkor is csak kompatibilis NVIDIA illesztőprogramokra és hardverre korlátozódik majd. Azoknak a Linux-felhasználóknak, akik sok videót néznek a böngészőben, különösen laptopon, ez végül kézi beállítás nélküli alacsonyabb fogyasztást jelenthet.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/firefox-vulkan-video-decoding-nvidia), 2026. július 1.
