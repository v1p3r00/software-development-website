---
title: "Több mint 300 fizetési oldalra került kártyaadat-lopó kód nyolc országban"
description: "A Guardio Labs egyetlen, PartyLine nevű művelethez köti a parkolási bírságok, adók és webáruházak fertőzött fizetési oldalait. A támadók közös szkripteket írnak át."
cover: "/images/library/lib-payment-terminal/cover.webp"
coverAlt: "Bankkártyás fizetési terminál PIN-billentyűzettel"
coverCredit: "Fotó: Santeri Viinamäki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:IZettle_PIN_payment_terminal.jpg"
tags: [it-hírek, security, ecommerce]
date: 2026-12-25 07:37
image: /articles/partyline-card-skimmers-300-pages/share-hu.jpg
---

Nyolc ország több mint 300 fizetési oldalára került bankkártyaadatokat lopó kód a Guardio Labs kutatása szerint, amelyet a The Hacker News 2026. december 24-én ismertetett. A Guardio által PartyLine-nak nevezett művelet elérte a parkolási bírságok, a közüzemi számlák, a megyei ingatlanadók, a társadalombiztosítás és a börtöntelefon-egyenlegek befizetőoldalait. Érintettek jegyárusító oldalak és egy több mint 220 bútorboltot kiszolgáló platform is.

## Egy beszállító, rengeteg áldozat

A támadóknak sokszor nem kell minden oldalt külön feltörniük. Elég egy olyan fájlt vagy űrlapot átírniuk, amelyet sok webhely tölt be ugyanattól a szolgáltatótól.

- **Payway.** A novemberben dokumentált első hullámban ennek a fizetési szolgáltatónak a fizetési űrlapját módosították. Nagyjából 80 amerikai lap oldala vált veszélyessé, köztük a Boston Herald, a Denver Post és a New York Daily News. A kártékony sort november 19-én eltávolították.
- **RenCommerce.** A bútorboltoknak kiküldött jQuery fájlba írtak kódot. Ez már akkor ellopja a kártyaadatot, ha a vásárló a megrendelés gombja fölé viszi az egeret, kattintani sem kell.
- **ArrowPOS.** Az éttermi rendelőrendszer közös szkriptje körülbelül 290 rendelési oldalra vitte el a kódot.
- **UserWay.** A cég széles körben használt akadálymentesítő moduljához fűztek hozzá kódot.

Az ArrowPOS esete jól mutatja, mennyire kitartóak a támadók. A Reflectiz biztonsági cég szerint a fájlt december 7-én fertőzték meg, 11-én tiszta változatra cserélték, 16-án pedig újra fertőzött volt. December 20-án még mindig ez volt a helyzet. A Reflectiz nem tudta megállapítani, hogy itt valóban loptak-e el kártyaadatokat.

## Hogyan marad rejtve

A betöltő kód megvárja, hogy megjelenjen az oldalon egy kártyamező. A legtöbb változat ezután WebRTC-adatcsatornát nyit a támadók szervere felé a 40000-es UDP-porton, és azon kapja meg a lopást végző kódot. A hagyományos webes kéréseket figyelő eszközök ezt a forgalmat nem feltétlenül veszik észre.

Yuval Barkan, a Guardio kutatási és innovációs alelnöke szerint a szerver megnézi az oldalt, az IP-címet és a böngészőt, mielőtt bármit elküldene. Az egyik elfogott, nagyjából 2,7 KB-os változat a kártyaszámot, a lejáratot és a CVV-kódot gyűjti, kérésre pedig a nevet, az e-mail-címet, a telefonszámot és a lakcímet is.

A Guardio november 10. és december 18. között több mint 1,69 millió letöltési kérést számolt. Ez azt jelzi, hányszor kérték le a kódot, és nem azonos az ellopott kártyák számával.

## Átfedés korábbi kutatásokkal

Az eredmények részben egybevágnak a Reflectiz, a Report URI, a Source Defense, a Jscrambler és a Sansec megállapításaival. Múlt héten mi is írtunk a [Vue, jQuery és Bootstrap könyvtárnak álcázott kódokról](/hu/articles/jsdelivr-webrtc-card-skimmers/), amelyek a jsDelivren és a Lowe's áruházlánc CDN-jén bukkantak fel. A Sansec QuickFetch néven követi az elkövetőt, amely legalább június óta aktív.

## Mit jelent ez a vállalkozásodnak

Ha online kártyás fizetést fogadsz, a fizetési oldalon futó külső szkript a te kockázatod is. A kutatók tanácsai közül ezekkel érdemes kezdeni:

- Írd össze a fizetési oldalon betöltődő összes szkriptet, és vedd ki, amelyikre ott nincs szükség.
- Rögzítsd a könyvtárak verzióját, ellenőrizd őket, és figyeld, változik-e a külső szerveren tárolt példány.
- Figyeld a WebRTC-kapcsolatokat a fizetési oldalon, és ne adj túl tág engedélyeket a Content Security Policyben.
- A kosarat és a pénztárat is teszteld. A Reflectiz szerint a csak kezdőlapot betöltő ellenőrzők sosem látják ezt a kódot.

Ha december 7. óta ArrowPOS rendszerű éttermi oldalon rendeltél, nézd át a kártyaforgalmadat, és jelezd a bankodnak az ismeretlen terhelést.

Források: [The Hacker News](https://thehackernews.com/2026/12/hackers-plant-card-skimming-loaders-on.html), [Hackread](https://hackread.com/reflectiz-finds-payment-card-skimmer-hidden-in-arrowpos-code-exposing-290-restaurant-ordering-pages/)
