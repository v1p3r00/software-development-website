---
title: "Kevesebb processzoridőt használ nagy JPEG-eknél a Firefox 156"
description: "A libjpeg-turbo segítségével már dekódolás közben kicsinyít, és a PDF-nézője is gyorsabban indul."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, nyílt forráskód, web]
date: 2026-09-15 01:15
---

A Mozilla kiadta a Firefox 156-ot. A frissítés sokkal kevesebb memóriával dekódolja a nagy JPEG képeket, akár 45 százalékkal gyorsabban indítja a beépített PDF-megjelenítőt, és javítja az előző verzió egyik hibáját, amely az összes hálózati kapcsolatot megszakíthatta. A kiadás 2026. szeptember 15-én érkezett frissítésként, az OMG! Ubuntu egy nappal korábban írt róla, amikor a fájlok megjelentek a Mozilla szerverein.

## Gyorsabb JPEG-dekódolás

A Firefox mostantól a libjpeg-turbo könyvtár IDCT skálázását használja. Ahelyett, hogy a teljes méretű képet betöltené a memóriába, és csak utána kicsinyítené le a megjelenítéshez, a böngésző már dekódolás közben kicsinyít. A Mozilla hibajegyében szereplő mérések szerint nagyon nagy képek betöltésénél akár hússzor kevesebb memória kell, és a dekódolás akár kétszer gyorsabb. Az OMG! Ubuntu megjegyzi, hogy a legtöbb felhasználó nem fog különbséget érezni, mert a dekódolás eddig is gyors volt. A javulás főleg a hatalmas fotókat tartalmazó oldalakon és a kevés memóriájú gépeken számít.

## PDF-megjelenítő

A PDF.js alapú beépített PDF-megjelenítő akár 45 százalékkal gyorsabban indul. A háttérben futó feldolgozója mostantól korábban töltődik be, nem csak akkor, amikor szükség van rá.

## Szponzorált javaslatok

A címsor szponzorált javaslatai mostantól Franciaországban, Németországban és Olaszországban is aktívak. A Beállítások Keresés részében, a Firefox Suggest alatt, a szponzorok javaslatainál kapcsolhatók ki.

## Hibajavítások

A kiadás javítja a Firefox 155 azon hibáját, amelynél a beépített ingyenes VPN megszakíthatta az összes hálózati kapcsolatot. További javítások: képek szöveggé alakulása húzáskor a formázott szövegszerkesztőkben, MP4-be csomagolt FLAC hang lejátszási hibája például a Bilibilin, hiányzó feliratok a kép a képben módban, csoportosan mozgatott könyvjelzők kiugrása a mappájukból, valamint HTTP oldalak betöltési hibája bekapcsolt DNS over HTTPS mellett. A biztonsági javítások a Mozilla [mfsa2026-90 számú közleményében](https://www.mozilla.org/security/advisories/mfsa2026-90/) szerepelnek.

## Hogyan szerezhető be

Ubuntun a Firefox a háttérben frissül a Snap Store-ból, és újraindítást kér, amikor a frissítés kész. Windowson, macOS-en és a Mozilla linuxos binárisával a frissítés a böngészőből telepíthető. A többi Linux-disztribúció a saját tárolóiban adja ki.

## Mi következik

A Firefox 156 a második kiadás a Mozilla új, havi kétszeri kiadási ütemezése szerint. A Firefox 157 nagyjából két héttel később várható, és ha tartja az ütemet, alapértelmezetté teheti a Nova újratervezést.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/firefox-156-released), 2026. szeptember 15.
