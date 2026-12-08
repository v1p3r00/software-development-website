---
title: "Kiolvasták az AES-kulcsot egy MyQ garázskapu-hídból"
description: "Kusha az SWD debug lábakon olvasta ki a kulcsot, majd helyi MQTT-brókerrel elérte, hogy az eszköz offline állapotban ne induljon újra."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Elektronikus áramköri lap közelről"
coverCredit: "Fotó: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-hírek, biztonság, visszafejtés]
date: 2026-11-19 17:15
---

Egy Kusha néven ismert hacker megakadályozta, hogy egy LiftMaster myQ garázskapu-vezérlő híd újrainduljon, valahányszor nem éri el a gyártó felhőjét: kinyerte az eszköz titkosítási kulcsát, és helyi szerverre irányította. A projektről Maya Posch írt a Hackadayn 2026. november 19-én.

## A probléma

Az eszköz a LiftMaster MyQ Home Bridge, 819LMB típus. A LiftMaster a Chamberlain márkája, és a cég myQ felhőjéhez való hozzáférés miatt nem először kerül összetűzésbe az otthonautomatizálás felhasználóival. A Hackaday szerint a híd még helyi használat mellett is ragaszkodik bizonyos távoli szerverekhez, és időtúllépések miatt folyamatosan újraindul. Aki a garázskaput le akarja választani az internetről, annak így az eszköz szinte használhatatlan.

## A kulcs megszerzése

A híd MQTT-n, egy könnyű üzenetküldő protokollon kommunikál a szervereivel, és titkosítja a forgalmat. A kulcs az eszköz Cortex-M4 mikrovezérlőjén van. A panelen az SWD hibakereső tüskék és az áramkör többi része is hozzáférhető. Így a chip bekötése után egy rövid Arduino-programmal ki lehetett olvasni a kulcsot, ez a program a GitHubon elérhető.

## Hamis felhő

A kulcs birtokában Kusha helyi MQTT brókert futtat, amely ezt használja, és válaszol a híd rendszeres jelentkezéseire. Egy helyi DNS-szerver a gyártó mqdevice.com domainjeit erre a brókerre irányítja. A híd azt hiszi, hogy a felhővel beszél, nem jár le az időkorlát, és nem indul újra. A megoldáshoz Docker-konfiguráció is tartozik, így az azonos típus tulajdonosai könnyebben futtathatják.

## Miért fontos

Sok okosotthon-eszközt úgy terveznek, hogy a gyártó felhőjétől függjön, még olyan funkcióknál is, amelyek helyben is futhatnának. Ha a felhő megváltozik, megszűnik, vagy a tulajdonos egyszerűen letiltja, a hardver rosszul működik. Az ilyen projektek megmutatják, hogy nyitott hibakereső portokkal és egyszerű eszközökkel a tulajdonosok visszaszerezhetik az irányítást a megvásárolt eszközök felett. Azt is megmutatják, hogy egy védelem nélküli chipen tárolt kulcs csak addig titok, amíg a panelhez senki nem fér hozzá.

Erről írt még [Kusha blogja](https://kusha.me/blog/stop_myq_homebridge_819lmb_rebooting/).

Forrás: [Hackaday](https://hackaday.com/2026/11/19/preventing-a-garage-door-opener-from-rebooting-when-offline/), 2026. november 19.
