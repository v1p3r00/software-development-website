---
title: "A Hisense tévé kikapcsolt személyre szabott hirdetésekkel is követi, mit nézel"
description: "Egy brit 55U65QEVS vizsgálata szerint a VIDAA U09.60 rendszer továbbra is tartalom-ujjlenyomatokat küld egy reklámcégnek."
cover: "/images/library/lib-security-cctv/cover.webp"
coverAlt: "Térfigyelő kamera egy oszlopon"
coverCredit: "Fotó: Holzklöppel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Surveillance_camera_in_K%C3%B6nigsdorf.jpg"
tags: [it-hírek, biztonság, adatvédelem]
date: 2026-12-05 21:45
---

Egy Hisense okostévé akkor is adatot küldött egy reklámcégnek arról, ami a képernyőn ment, amikor a tulajdonosa kikapcsolta a személyre szabott hirdetéseket. Ezt Gabriel Werneck szoftvermérnök vizsgálata állapította meg. Eredményeit a GitHubon tette közzé, a Help Net Security munkatársa, Sinisa Markovic 2026. december 7-én írt róluk.

## Mit küld a tévé

Werneck rootolt egy brit Hisense 55U65QEVS készüléket, amelyen a VIDAA U09.60 rendszer futott, ez a Hisense saját tévés operációs rendszere. A Nexxen nevű, korábban Tremor és Unruly néven ismert reklámcég automatikus tartalomfelismerő (ACR) szoftverét találta rajta. A Nexxen intézi a VIDAA hirdetésértékesítését Észak-Amerikában, és kizárólagos joga van a nézési adatokhoz.

Nagyjából 2,7 másodpercenként a tévé hang-ujjlenyomatok csomagját küldte a Nexxennek, az eszközazonosítóval és a képernyőn futó alkalmazás nevével együtt. A Nexxen egyezéssel és műfajjal válaszolt. Amikor Werneck az ujjlenyomatokat egy nyílt forráskódú film hangsávjával vetette össze, a tévé kimenetének 88 százalékával egyeztek. Az eszközazonosító állandó, és a tévés fiókhoz kötődik.

Mivel a rendszer a hangra épül, nem csak a beépített alkalmazásokat figyelheti. Werneck szerint mivel a hangkimenetet hallgatja, mindegy neki, honnan jön a kép. Úgy véli, HDMI-forrásokat, például játékkonzolokat is rögzítene, bár az általa elkapott forgalom egy tesztvideóból származott, nem HDMI-bemenetről.

## Két külön kapcsoló

A legfontosabb megállapítás a beállításokról szól. A személyre szabott hirdetések kikapcsolása nem állította le a forgalmat. Az csak akkor szűnt meg, amikor Werneck visszavonta a hozzájárulást az Enhanced Viewing Service nevű funkcióhoz. Arra figyelmeztet, hogy a személyre szabott hirdetések és a követés két külön kapcsoló. A követőprogram még ezután is futott a háttérben, adatküldés nélkül, és szerinte egy frissítés vagy egy újra bepipált négyzet ismét bekapcsolhatja.

Talált egy hangszolgáltatást is, amely nyitva tartja a beépített mikrofont, bár ebből kimenő forgalmat nem látott. Megjegyezte, hogy ez akkor is egy folyamatosan olvasott mikrofon a nappaliban. Egy Hisense naplózó szolgáltatás a sorozatszámmal, MAC-címmel és eszközazonosítóval jelölve jelenti az alkalmazáshasználatot. Werneck szerint mindez nem véletlen.

## Háttér

A Nexxen és a VIDAA hirdetési megállapodása a hírek szerint legalább 2029-ig szól, és a Nexxen állítólag mintegy 60 millió dollárt fektetett a VIDAA-ba. Egy évvel korábban Texas főügyésze [beperelte a Hisense-t, a Samsungot, az LG-t, a Sonyt és a TCL-t](https://www.texasattorneygeneral.gov/news/releases/attorney-general-paxton-sues-five-major-tv-companies-including-some-ties-ccp-spying-texans) az ACR miatt, a Hisense ellen pedig ideiglenes tiltó végzést adtak ki. Aki korlátozni szeretné a követést, ne csak a hirdetési beállításokat nézze, hanem az Enhanced Viewing Service kapcsolót is.

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/12/07/hisense-tv-tracking-vidaa/), 2026. december 7.
