---
title: "Kikerült a bétából a GeForce NOW linuxos alkalmazása"
description: "Hét hónap után az Nvidia hivatalosan támogatja az Ubuntu 24.04 LTS-t és az újabbakat, és saját Flatpak-tárolót ad."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Az Nvidia székháza a kaliforniai Santa Clarában"
coverCredit: "Fotó: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-hírek, linux, játékok, alkalmazások]
date: 2026-08-13 18:45
---

Kikerült a béta állapotból az Nvidia natív GeForce NOW alkalmazása Linuxra. Hét hónapnyi nyilvános tesztelés után a felhőalapú játékkliens stabil kiadás lett, hivatalos Ubuntu 24.04 LTS és újabb támogatással, írta az OMG! Ubuntu 2026. augusztus 13-án. Az Nvidia saját Flatpak-tárolón keresztül is elkezdte terjeszteni az alkalmazást.

## Mire jó a GeForce NOW

A GeForce NOW az Nvidia adatközpontjaiból streameli a PC-s játékokat, így a játékosok a GeForce RTX videokártyák teljesítményét kapják, sugárkövetéssel és DLSS-sel együtt, anélkül hogy megvennék a hardvert. A kínálat több mint 4500 PC-s címet fed le, amelyeket a felhasználók már megvásároltak például a Steamen. Az alkalmazás előtt a linuxosoknak böngészőből kellett játszaniuk, kevesebb funkcióval.

## .bin fájlból Flatpak

A béta idején az Nvidia csak .bin telepítőként kínálta az appot. Most külön Flatpak-tároló van, és az alkalmazás felhasználónként telepíthető com.nvidia.geforcenow néven a flatpak paranccsal. A Flatpak csomagolás sok disztribúción megkönnyíti a telepítést és a frissítést, bár az Nvidia hivatalosan csak az Ubuntut nevezi meg.

Az Nvidia szerint a közösség visszajelzései a béta alatt a teljesítmény, a stabilitás és a kidolgozottság javulásához vezettek. Egyes szerveroldali változások minden platformot érintenek. Az Nvidia szerint a DLSS Frame Generation optimalizálásai miatt a streamelt játékok reszponzívabbnak érződnek, még 60 és 120 képkocka/másodpercnél is.

## Az ingyenes csomag korlátai

Az ingyenes, reklámokkal támogatott csomagnak vannak korlátai. Csak nagyjából 2000 játékot kínál, sugárkövetés nélkül, legfeljebb egyórás munkamenetekkel és 1080p-s maximális felbontással. A fizetős csomagok több játékot, hosszabb munkameneteket, nagyobb felbontást és képfrissítést adnak.

## Egy bökkenő az Nvidia-kártyásoknak

Az Nvidia azt tanácsolja az Nvidia videokártyát használóknak, hogy Xorg munkamenetben futtassák az appot. Ez gondot okoz a legújabb Ubuntun. Az Ubuntu 26.04 LTS alapértelmezett GNOME asztalán már nincs Xorg munkamenet, így ezek a felhasználók ott külön beállítás nélkül nem tudják követni az Nvidia tanácsát.

## Miért fontos

A linuxos játék gyorsan nőtt a Valve Protonjának és a Steam Decknek köszönhetően, de néhány népszerű online játék a csalásvédelmi rendszerek miatt még mindig nem fut. A felhős streamelés ezt megkerüli, mert a játék az Nvidia windowsos szerverein fut. Egy stabil, hivatalosan támogatott klienssel a GeForce NOW komolyabb lehetőség lesz azoknak a linuxosoknak, akik ezekkel a játékokkal játszanának, vagy régebbi hardverük van.

Erről írt még a [Linuxiac](https://linuxiac.com/geforce-now-linux-app-exits-beta-adds-flatpak-repository/).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/nvidia-geforce-now-linux-stable), 2026. augusztus 13.
