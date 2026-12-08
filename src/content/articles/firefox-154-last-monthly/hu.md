---
title: "A Firefox 154 az utolsó havi kiadás"
description: "Szeptember elejétől a Mozilla havonta kétszer ad ki új verziót."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, linux, nyílt forráskód, web]
date: 2026-08-18 17:15
---

A Mozilla 2026. augusztus 18-án kiadta a Firefox 154-et, ez az utolsó verzió, amely a megszokott négyhetes menetrendet követi. Szeptember elejétől kéthetente jön új Firefox, így a Firefox 155 egy hónap helyett pár héten belül várható. Az OMG! Ubuntu még aznap beszámolt a kiadásról.

## Gyorsabb kiadási ritmus

A Mozilla júliusban jelentette be a kéthetes ciklusra való áttérést, ahogy azt akkor a gHacks is megírta. A változás közelebb hozza a Firefoxot a Chrome és az Edge tempójához, és az új funkciók és javítások gyorsabban, kisebb lépésekben jutnak el a felhasználókhoz. Egy-egy kiadás kevesebb változást tartalmaz majd.

## Mi újság a Firefox 154-ben

Több változás az AI-funkciókat érinti. A címsorban egy új Manage AI gyorsművelet közvetlenül megnyitja a böngésző AI-beállításait. A Smart Window nevű AI-alapú böngészési módban, amely egyes felhasználóknak elérhető, a lapcsoportokat már felhős nyelvi modell is létrehozhatja, amely összegyűjti az összetartozó lapokat és nevet javasol. A régebbi okos lapcsoportok helyi modellt használnak.

A teljes oldalas fordítás már az iframe-ek tartalmát is lefordítja, és minden oldalbetöltéskor felismeri a nyelvet. A kiadási jegyzet szerint a videóban való tekerés minden operációs rendszeren jelentősen gyorsabb. Az egyik kapcsolódó javítás macOS-en, hardveres dekódolással nagyjából 260-ról 30 ezredmásodpercre csökkenti a tekerés késleltetését.

További változások:

- A Firefox View eszköztárikonja eltűnik az új profilokból és azokból, amelyek mostanában nem használták. Vissza lehet tenni.
- A PDF-nézegető a helyes kiemelési színt használja a kijelölt szöveghez, és követi a rendszer nagy kontrasztú beállításait.
- Windowson és Linuxon teljes képernyős módban a függőleges lapsáv az eszköztárral együtt rejtőzik el.
- A profilmentés macOS-re is megérkezik, és Windows, macOS és Linux között is visszaállítható.
- Azok az oldalak, amelyek ki vannak véve a bezáráskori sütitörlésből, megtartják a követés elleni védelmet.
- A helyi hálózati hozzáférés védelme már a WebSocket kapcsolatokra is kiterjed.
- A Startpage keresőként választható Németországban, Franciaországban, Ausztriában, Svájcban és Hollandiában.
- A Ctrl+F5-ös kemény újratöltés a tárolt faviconokat is törli, a JSON-nézegető pedig útvonalmorzsát mutat.

## Webfejlesztőknek

A kiadás támogatja a text-box-trim és text-box-edge CSS tulajdonságokat, valamint a sibling-index() és sibling-count() függvényeket, amelyekkel egyes elrendezések külön JavaScript nélkül is megoldhatók. Windowson alternatív alkalmazásikonok is feloldhatók, a Mozilla szerint az egyedi ikonok hamarosan Linuxra és macOS-re is megérkeznek.

## Mit jelent a felhasználóknak

A legtöbb ember számára az új menetrend láthatatlan lesz, mert a Firefox a háttérben frissíti magát. A Firefoxot csomagoló Linux-disztribúcióknak és a böngészőfrissítéseket kezelő szervezeteknek viszont kétszer olyan gyakran kell foglalkozniuk frissítéssel. Akinek lassabb változás kell, annak továbbra is ott az Extended Support Release.

Erről írt még az [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/154).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/firefox-154-released), 2026. augusztus 18.
