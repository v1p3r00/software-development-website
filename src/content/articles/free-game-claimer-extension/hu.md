---
title: "A Free Game Claimer bővítmény automatikusan begyűjti az ingyenes játékokat a Steamen, az Epicen és a GOG-on"
description: "A Chrome-ra és Firefoxra készült bővítmény öt áruházban figyeli az ingyenes játékokat, és ütemezve begyűjti őket a meglévő bejelentkezéssel, jelszó kérése nélkül."
cover: "/images/library/lib-hw-laptop/cover.webp"
coverAlt: "Háttérvilágítású laptop-billentyűzet"
coverCredit: "Fotó: Gre123gr / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Backlit_Laptop_Keyboard.jpg"
tags: [it-hírek, játékok, pc-s játékok, böngészőbővítmények]
date: 2026-12-13 07:13
image: /articles/free-game-claimer-extension/share-hu.jpg
---

A Free Game Claimer nevű böngészőbővítmény automatikusan hozzáadja az ingyenes játékokat a felhasználó Steam, Epic Games Store, GOG, IndieGala és Prime Gaming fiókjához, írta szombaton a Tom's Hardware a VideoCardz értesülésére hivatkozva. A bővítmény a Google Chrome-ban, más Chromium-alapú böngészőkben és a Firefoxban fut, a kódja a GitHubon érhető el.

Az eszközt egy spin311 nevű GitHub-felhasználó készítette, aki először az Epic Games Store-hoz írt automatikus begyűjtő programot, majd ebből lett a böngészőbővítmény.

## Hogyan működik

A bővítmény nem kér felhasználónevet vagy jelszót. A felhasználó maga jelentkezik be az egyes áruházakba a böngészőben, a bővítmény pedig ezt a mentett munkamenetet használja. A Tom's Hardware megfogalmazásában maga az alkalmazás nem kéri el a belépési adatokat.

Alapértelmezés szerint naponta egyszer keres ingyenes címeket, és begyűjti őket. Az ütemezés átállítható böngészőindításra, óránkéntire, hatóránkéntire vagy tizenkét óránkéntire. A projekt GitHub-oldala szerint kiválasztható, mely platformokat figyelje, és látható, hány játékot gyűjtött be eddig. A bővítmény a szokásos böngésző-API-kat használja a tároláshoz, a lapokhoz, a szkriptekhez és az időzítéshez.

A „Claim now” gomb azonnal elindítja az ellenőrzést. A Tom's Hardware szerint ez gyakran hibátlanul működik, de az áruházak néha CAPTCHA-t dobnak fel, amelyet kézzel kell megoldani.

Egy külön Free Games fül listázza az aktuális és közelgő ingyenes játékokat szolgáltatás szerint szűrhetően, ami azoknak is hasznos, akik inkább kézzel gyűjtenek.

## Nyitott kérdések

Az ingyenes játékakciók a PC-s játékvilág állandó részévé váltak. Az Epic Games Store hetente ad címeket, a GOG, a Prime Gaming és mások is rendszeresen tartanak promóciókat. Több áruházat figyelni fárasztó, ezért vonzó az automatizálás.

Vannak azonban hátulütői. Az automatikusan hozzáadott játékok észrevétlenek maradhatnak a könyvtárban, ami az áruházak promóciós célját is gyengíti. Fórumozók az adatgyűjtésre és a fiókeltérítés kockázatára is rákérdeztek, ezekre a Tom's Hardware cikke nem tér ki. A GitHub-oldalon ráadásul MIT és GPL-3.0 licencinformáció is szerepel, így a pontos licencfeltételek nem teljesen egyértelműek.

A beszámolókban nem szerepel az áruházak reakciója, és az automatikus begyűjtésre vonatkozó felhasználási feltételeiket a beszámolók nem tárgyalták.

## Mit jelent ez neked

Ha minden ingyenes játékot meg akarsz szerezni anélkül, hogy öt áruházat böngésznél, ez kényelmes megoldás, és a munkamenet-alapú működés miatt soha nem kell jelszót beírnod a bővítménybe. Ugyanakkor minden olyan bővítmény, amely szkripteket futtathat bejelentkezett áruházoldalakon, műveleteket végezhet a fiókjaidban. Ezért csak a hivatalos bővítményboltból telepítsd, vagy fordítsd le a GitHub-forrásból, nézd át a kért engedélyeket, és minden áruházi fiókon tartsd bekapcsolva a kétlépcsős azonosítást. Ha inkább kicsi, válogatott könyvtárat szeretnél, a Free Games fül kézi begyűjtéssel jobb választás lehet.

Forrás: [Tom's Hardware](https://www.tomshardware.com/video-games/pc-gaming/free-game-claimer-browser-extension-claims-free-games-automatically-on-steam-epic-gog-and-more-runs-in-chrome-and-firefox-without-asking-for-credentials), [GitHub](https://github.com/spin311/epic-free-games-claim)
