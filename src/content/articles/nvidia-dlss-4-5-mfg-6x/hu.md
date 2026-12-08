---
title: "Bekapcsolta az NVIDIA a DLSS 4.5 dinamikus képkocka-generálását és a 6X módot"
description: "Új meghajtó és NVIDIA App frissítés hozza el az RTX 50-es kártyákra."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Az Nvidia székháza a kaliforniai Santa Clarában"
coverCredit: "Fotó: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-hírek, hardver, videókártyák, játékok]
date: 2026-03-31 16:45
---

Az Nvidia kiadta a DLSS 4.5 második részét, amely dinamikus többképkocka-generálást (Dynamic Multi Frame Generation) és új, 5x-ös és 6x-os képkocka-generálási módokat hoz a GeForce RTX 50-es sorozatú videokártyákra. A funkciók 2026. március 31-én érkeztek az Nvidia App bétaverzióján keresztül. A DSOGaming a megjelenés napján egy tucat játékban próbálta ki őket.

## Mit csinál a Dynamic MFG

A többképkocka-generálás MI-vel hoz létre extra képkockákat a játék által ténylegesen kirajzolt képkockák között. Eddig a játékosok rögzített szorzót választottak. A Dynamic Multi Frame Generation menet közben a monitor maximális frissítési frekvenciájához igazítja a szorzót. Ha a képkockasebesség meghaladná azt, amit a kijelző meg tud jeleníteni, a DLSS csökkenti a szorzót, ha pedig a játék lelassul, újra növeli. Az Nvidia a gyors, 240 és 360 Hz-es monitorokhoz tervezte a funkciót.

Az új 5x-ös és 6x-os mód feljebb tolja a plafont. 6x-os módban a képernyőn megjelenő minden hat képkockából öt generált, nem kirajzolt.

## Mely kártyákon és hogyan kapcsolható be

A Dynamic MFG és az 5x-ös, 6x-os mód csak RTX 50-es kártyákon működik. Azokban a játékokban, amelyek még nem támogatják natívan a funkciókat, a játékosok az Nvidia App DLSS-felülbírálási beállításaiban kapcsolhatják be őket.

Az Nvidia bétában egy új képkocka-generálási modellt is kiadott Preset B néven. Ez a DLSS 4.5 Super Resolution modellel működik, és további felületi puffereket használ, hogy csökkentse a hibákat a képernyőn lévő elemeken, például a célkereszten, amely képkocka-generálásnál villódzhat. A Preset B az RTX 40-es kártyákat is támogatja.

## A korlátok

A generált képkockák simábbnak mutatják a mozgást, de nem teszik gyorsabbá a játék reakcióját. A Tom's Hardware rámutat, hogy egy 30 képkocka/másodperccel futó játék 6x-os szorzóval is 30 képkocka/másodpercesnek érződik, mert a játék csak a valódi képkockákon reagál a bemenetre. A magas alap képkockasebesség továbbra is fontos, különösen a gyors lövöldözős játékokban. Az Nvidia Reflex 2 a frame warp technikával segíthetne a reakcióidőn, de késik, és nincs megjelenési dátuma.

## Háttér

Az Nvidia 2026 januárjában a CES-en jelentette be a DLSS 4.5-öt. Többképkocka-generálása a DLSS transformer modell második generációjára épül. Az első rész, egy továbbfejlesztett Super Resolution modellel, az év elején jelent meg.

## Miért fontos

A magas frissítési frekvenciájú monitorok egyre elterjedtebbek, és a képkocka-generálás az Nvidia fő eszköze arra, hogy erősebb hardver nélkül is kihasználhatók legyenek. A Dynamic MFG levesz némi kézi hangolást a játékosok válláról, mert nem kell minden játéknál kitalálniuk a megfelelő szorzót. Hogy a többlet generált képkockák a gyakorlatban elég tisztán néznek-e ki, azt az olyan gyakorlati tesztek döntik el, mint a DSOGamingé.
Erről írt még: [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/nvidia-dlss-4-5-dynamic-mfg-plus-5x-and-6x-framegen-modes-enter-beta-for-rtx-50-series-users-update-offers-greater-control-over-generated-frame-rates-and-more-headroom-for-high-refresh-rate-displays)

Forrás: [DSOGaming](https://www.dsogaming.com/articles/weve-tried-nvidia-dlss-4-5-dynamic-mfg-and-multi-frame-gen-x6-across-a-dozen-games-here-are-our-thoughts/), 2026. március 31.
