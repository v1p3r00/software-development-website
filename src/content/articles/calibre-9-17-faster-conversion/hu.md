---
title: "Gyorsabban konvertál és JPEG XL-t is olvas a Calibre 9.17"
description: "A MOBI, AZW3 és PDB kimenet tömörítése gyorsabb lett."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Önkéntes számítógépet javít egy Linux-napi rendezvényen"
coverCredit: "Fotó: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-hírek, linux, nyílt forráskód, alkalmazások]
date: 2026-10-23 18:45
---

A calibre 9.17, az ingyenes e-könyv-kezelő új változata gyorsabbá teszi a Kindle- és néhány más formátumba való átalakítást, és támogatja a JPEG XL képeket. Az OMG! Ubuntu 2026. október 23-án számolt be a kiadásról. A változások teljes listája a [GitHubon lévő kiadási jegyzékben](https://github.com/kovidgoyal/calibre/releases/tag/v9.17.0) olvasható.

## Gyorsabb átalakítás

A calibre tömöríti a kimenetet, amikor MOBI, AZW3 és PDB fájlokat készít. Ez a tömörítés most gyorsabb, így rövidebb ideig tart a könyvek átalakítása ezekbe a formátumokba. A MOBI és az AZW3 a régebbi és mostani Amazon Kindle olvasók formátuma, így a változás azoknak segít, akik saját könyveiket töltik Kindle-re. A kiadási jegyzék pontos számokat nem közöl.

## JPEG XL képek

A calibre most már átalakítás közben be tudja olvasni az e-könyvekben és más dokumentumokban lévő JPEG XL képeket. A JPEG XL újabb képformátum, amely kisebb fájlméret mellett is jó minőséget ad, és olyan funkciókat támogat, mint a HDR. Támogatása egyre több programban jelenik meg, nemrég a Firefoxba is bekerült.

## Kisebb fejlesztések

- a program követi a rendszer mozgáscsökkentési beállítását
- a Check Book eszköz most ellenőrzi az akadálymentességi címkéket (ARIA-hivatkozásokat), és frissíti őket, ha az automatikus javítás megváltoztat egy azonosítót
- a katalógus készítésekor a létrehozó „calibre” lesz, a kiadás dátuma pedig a készítés napja
- új vagy javított hírletöltés a The Economist, az Associated Press és a Scientific American oldalaihoz
- kisebb változások a calibre AI-alapú, kalandjáték-szerű funkciójának szereplőválasztásában

## Hibajavítások

A 9.17 javítja a 9.16-tal érkezett hibákat a PDF és EPUB 3 átalakításban. Az Amazon és a Google Images metaadatforrásai most a camoufox böngészőmotorral töltik le az adatokat. Az egyéni sorozat ugyanazzal a sorszámmal most megbízhatóan mentődik. A teljes szöveges keresés ismét működik a könyvfájlok nélküli könyvtárakban, és a régebbi Tolino firmware-en javították a Kobo borítók kezelését. A sötét mód színei olvashatóbbak.

A beépített tartalomszerver, amely hálózaton osztja meg a könyvtárat, szintén kapott javításokat. A teljes szöveges keresés most csak az éppen nézett könyvtárra terjed ki, könyvtárváltáskor a megfelelő könyvek jelennek meg, és az asztali program értesítést kap a szerveren keresztül végzett átalakításokról.

## Telepítés

Linuxon a javasolt mód a [calibre weboldaláról](https://calibre-ebook.com/download) elérhető hivatalos telepítőszkript, amely letölti a programot és menübejegyzést hoz létre. A calibre a Flathubon és a Snap Store-ban is elérhető, de az OMG! Ubuntu jelzi, hogy ezek nem hivatalos változatok, amelyek eltérhetnek a hivatalostól. A calibre-t Kovid Goyal fejleszti, és néhány hetente jelenik meg új kiadás.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/calibre-9-17-faster-conversion), 2026. október 23.
