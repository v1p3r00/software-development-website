---
title: "Rajtakapták a Microsoft Bing Wallpaper alkalmazását: akadálymentesítési módba kényszerítette a Chrome-ot, és letakarta a keresőváltó ablakát"
description: "Egy Chromium-hibajegy szerint a Bing Wallpaper 1.1.476.0 akadálymentesítési módban tartotta a Chrome-ot, és ráborult a 'Visszavált a Google-ra' kérdésre. A Microsoft szerveroldalon kapcsolta ki."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programkód egy számítógép-monitoron"
coverCredit: "Fotó: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-hírek, microsoft, chrome, böngészők]
date: 2026-12-19 07:23
image: /articles/bing-wallpaper-chrome-dialog/share-hu.jpg
---

A Microsoft Windowsra készült Bing Wallpaper alkalmazása két módon is beleavatkozott a Google Chrome működésébe: teljes akadálymentesítési módba kapcsolta a böngészőt, ami lelassította, és saját réteget rajzolt a Chrome azon ablakára, amely megkérdezi a felhasználót, vissza akar-e váltani a Google keresőre. A viselkedést egy Google-alkalmazott dokumentálta egy 2026. december 16-án benyújtott Chromium-hibajegyben. A The Register december 18-i beszámolója szerint másnapra a jelenség megszűnt, láthatóan a Microsoft oldalán végrehajtott szerveroldali módosítás nyomán.

## Mit tárt fel a hibajegy

A bejelentés a Microsoft Bing Wallpaper 1.1.476.0-s verziójára vonatkozik, Windows 11 24H2-n és újabb rendszereken. A Bing Wallpaper egy kis Microsoft-alkalmazás, amely a Bing napi képét állítja be asztali háttérként.

A The Register ismertetése szerint az alkalmazás a Windows UI Automation (UIA) keretrendszeren keresztül kérdezgeti a Chrome-ot. Ezt a keretrendszert használják a képernyőolvasók és más segítő eszközök a képernyő tartalmának kiolvasására. Az eseménynaplók szerint az alkalmazás az indítás után röviddel, felhasználói beavatkozás nélkül végigjárta a Chrome mintegy 540 felületi és webtartalom-elemét.

A Chrome ilyen tevékenység észlelésekor bekapcsolja teljes webes akadálymentesítési támogatását, hogy a segítő szoftverek olvashassák az oldalakat. Egy különálló Chrome-hiba miatt azonban a tevékenység megszűnése után sem kapcsolja ki ezt az üzemmódot. Így a Chrome a munkamenet hátralévő részében végig teljes akadálymentesítési módban maradt. A bejelentő 20-25 százalékos teljesítménycsökkenést és körülbelül 15 százalékkal nagyobb memóriahasználatot mért.

## A keresőváltó ablak letakarása

A második probléma a Chrome keresőmotorra vonatkozó kérdését érintette. Ha a Chrome észleli, hogy megváltozott az alapértelmezett keresője, megjelenítheti a "Visszavált a Google Keresőre?" párbeszédablakot. A hibajegy szerint amikor ez az ablak megjelent, a Bing Wallpaper egy mindenek felett lévő kártyát és egy elsötétítő réteget rajzolt a képernyőre, amely arra szólította fel a felhasználót, hogy kattintson a "Keep it" (Megtartom) gombra, vagyis tartsa meg a Binget alapértelmezettként.

Nem ez az első eset, hogy a Microsoftot azon kapják, hogy felugró ablakokkal tereli a Chrome felhasználóit a Bing felé. A The Register már 2024-ben is beszámolt hasonló Windows-értesítésekről.

## Csendes javítás

December 17-én csendes-óceáni idő szerint 13:21-kor a Google-alkalmazott megjegyzést fűzött a hibajegyhez: az újbóli teszt során az alkalmazás már nem kapcsolta be a UIA-akadálymentesítést tétlen állapotban vagy az ablak megjelenésekor, és a fedőréteg sem jelent meg. A megjegyzés szerint az alkalmazás binárisai nem változtak, ami arra utal, hogy a Microsoft szerveroldali kapcsolóval tiltotta le a viselkedést. A hibát javítottként zárták le.

A The Register megkereste a Microsoftot, de nem kapott választ, és a lap szerint a viselkedés a cikk írása közben szűnt meg. A Google a hibakövetőn túl nyilvánosan nem nyilatkozott.

## Mi várható

Mivel a változtatás szerveroldalon történt, a Microsoft elvben új verzió kiadása nélkül is visszakapcsolhatná a viselkedést. A különálló Chrome-hibát, amely a UIA-tevékenység után is aktívan tartja az akadálymentesítési módot, külön követik, és annak javítása korlátozná minden olyan alkalmazás teljesítményre gyakorolt hatását, amely ilyen módon vizsgálja a Chrome-ot.

## Mit jelent ez a vállalkozásodnak

Az IT-rendszergazdák számára az eset arra figyelmeztet, hogy apró fogyasztói segédprogramok is befolyásolhatják a böngésző teljesítményét és a felhasználók döntéseit a felügyelt gépeken. Egy teljes géppark szintjén a 20-25 százalékos lassulás jelentős. Azok a szervezetek, amelyeknek nincs szükségük a Bing Wallpaperre, eszközkezelő rendszerükkel letilthatják vagy eltávolíthatják. A szabályzattal egységes keresőt beállító cégeknek azt is érdemes ellenőrizniük, hogy külső alkalmazások nem ösztönzik-e a munkatársakat annak megváltoztatására.

Forrás: [The Register](https://www.theregister.com/personal-tech/2026/12/18/bing-wallpaper-caught-interfering-with-chrome-default-search-dialog/5317556), [Chromium hibakövető](https://issues.chromium.org/issues/597869459)
