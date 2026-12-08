---
title: "Irányított textúra-árnyékolást kapott a Dark Souls 2 útvonalkövetéses modja"
description: "Ganaboy DS2LightingEngine bétája az AMD és Intel kártyák képhibáit is javítja."
cover: "/images/library/lib-gaming-pc/cover.webp"
coverAlt: "Gamer PC monitorral, billentyűzettel és hangszórókkal"
coverCredit: "Fotó: Brian Wong / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming_PC-Setup_-_Astaroth-_The_Completed_System.jpg"
tags: [it-hírek, játékok, modding, grafika]
date: 2026-05-01 21:15
---

Megjelent a DS2LightingEngine, a Dark Souls 2 fénymódjának új bétája az útkövetéses (path tracing) módhoz. A 2026. május 1-jei változat a játék minden elemére irányított textúra-alapú ambient occlusiont alkalmaz, és több hibát javít AMD-, Intel- és linuxos rendszereken. A DSOGaming 2026. május 1-jén számolt be a frissítésről.

## Mit csinál a mod

A DS2LightingEngine lecseréli a 2014-ben megjelent Dark Souls 2 megvilágítását. Az útkövetéses mód azt szimulálja, hogyan verődik vissza a fény egy jelenetben, ami jelentősen megváltoztatja a játék kazamatáinak, kastélyainak és barlangjainak kinézetét. A modot egy Ganaboy néven ismert modder készíti, az útkövetéses változat még bétában van.

## Irányított textúra-AO

A Dark Souls 2 sok textúrájába bele van égetve az ambient occlusion, vagyis az az árnyékolás, amely a mélyedéseket és a sarkokat sötétíti. Ebben a frissítésben ez a textúra-AO az útkövetés feldolgozási lépésében érvényesül, így már együtt működik az útkövetett fénnyel. A modder szerint az irányított textúra-AO mostantól mindenre érvényes. A cél az, hogy a felületek mélyebbnek hassanak.

## Javítások több videokártyához

A frissítés több hibát javít az Nvidián kívüli hardvereken:

- rózsaszín színek és ragyogási hibák AMD-kártyákon Linux alatt és Intel GPU-kon
- túlszaturált színek AMD-kártyákon
- több hiba a BVH-ban, a sugárkövetéshez használt adatszerkezetben, a Brume Tower és Shulva területeken, ráadásul a statikus textíliák is bekerültek

## Egyéb változások

A változat új színkorrekciós LUT-okat hoz. Ezek 8 bitesek, nem 16 bitesek, ezért a modder szerint HDR-t használóknak érdemes lehet kerülni őket. Két új atmoszféra-beállítás érkezett, módosult a Heide's Tower of Flame és a Things Betwixt megvilágítása, és frissült a dinamikusan világító tárgyak listája. A teljesítménymenü új része BVH-statisztikákat mutat. Akinél assertion hibák jelennek meg, annak a napárnyékokat PCSS-re érdemes állítania.

## Honnan lehet letölteni

A bétát a modder hivatalos Discord-szerverén terjesztik. Az útkövetés erőforrásigényes, a mod erős videokártyával rendelkező játékosoknak szól. Egyike azoknak a közösségi projekteknek, amelyek egyre több régebbi játékba hozzák el az útkövetést.

Erről írt még: [PC Gamer](https://www.pcgamer.com/games/dark-souls/the-creators-of-a-popular-dark-souls-2-lighting-mod-are-experimenting-with-path-tracing-and-oh-boy-it-no-longer-looks-like-an-xbox-360-game/)

Forrás: [DSOGaming](https://www.dsogaming.com/mods/new-dark-souls-2-path-tracing-mod-update-released-adding-directional-texture-ao-to-everything/), 2026. május 1.
