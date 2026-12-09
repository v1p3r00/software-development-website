---
title: "A Chrome natív reszponzív iframe-jei még mindig csak Chromiumban működnek, és biztonsági kérdéseket vetnek fel"
description: "A Chrome 154 frame-sizing CSS-tulajdonsága a tartalomhoz méretezi az iframe-et, de a Firefox és a Safari nem támogatja, a bírálók pedig adatszivárgástól tartanak."
cover: "/images/library/lib-hw-monitor/cover.webp"
coverAlt: "Gamer monitor tesztábrával"
coverCredit: "Fotó: Lucasbosch / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:EIZO_Foris_FG2421_VGA_computer_monitor_displaying_test_pattern.png"
tags: [it-hírek, webfejlesztés, szoftver, böngészők]
date: 2026-12-09 07:02
---

A webfejlesztők évek óta várják, hogy az iframe-ek JavaScript-trükkök nélkül igazodjanak a tartalmuk méretéhez. A Chrome 154 ezt egy új CSS-tulajdonsággal, a `frame-sizing`-gel hozta el, a megjelenés után több mint két hónappal azonban a funkció még mindig csak Chromium-alapú böngészőkben működik, a szabványbírálók pedig biztonsági aggályokat fogalmaztak meg. Az InfoQ december 7-én megjelent cikke a bevezetés állását vizsgálta.

A Chrome 154 és a Microsoft Edge 154 2026. szeptember 22-én hozta el a funkciót a stabil csatornára, az Edge ugyanazon a napon követte a Chrome megvalósítását. A Firefox és a Safari nem vezette be, a Mozilla és a WebKit pedig nem jelzett álláspontot a Chrome bevezetési szándékára. Egyelőre tehát azoknak az oldalaknak, amelyeknek minden böngészőben reszponzív beágyazás kell, továbbra is `postMessage`-alapú méretfrissítő szkriptekre kell támaszkodniuk.

## Hogyan működik

A beágyazó oldal az iframe-re állítja be a `frame-sizing` tulajdonságot. Lehetséges értékei: `auto`, `content-width`, `content-height`, `content-inline-size` és `content-block-size`. A Chrome dokumentációjának egyik példája teljes szélességűre állítja az iframe-et, a magasságát pedig a tartalomhoz igazítja:

```css
.embed {
  width: 100%;
  frame-sizing: content-height;
}
```

A beágyazott dokumentumnak egy meta címkével kell engedélyeznie ezt a fejlécében:

```html
<meta name="responsive-embedded-sizing" content="allow-origins=*">
```

Más domainről érkező beágyazásnál az `allow-origins` helyettesítő karakter helyett konkrét kiadói originöket is felsorolhat. A beágyazott oldal betöltés után jelenti a méretét, ha pedig később változik az elrendezése, a `window.requestResize()` hívással jelez. A specifikáció a CSS Box Sizing Module Level 4 részeként készül.

## Biztonsági aggályok és átállási gondok

A W3C Technical Architecture Group júliusi áttekintésében Daniel Clark, a Microsoft munkatársa azt írta, hogy az iframe-oldali engedély nincs szűkítve, így információ szivároghat egy rosszindulatú beágyazó oldal felé. Azt javasolta, hogy a böngészők figyelmeztessék a fejlesztőket, ha a funkciót `frame-ancestors` vagy `X-Frame-Options` védelem nélkül használják. Anne van Kesteren, a WHATWG szerkesztője a CSS munkacsoport hibakövetőjében arra figyelmeztetett, hogy a meta címkés megoldás a webhelyek közötti szkripteléssel (XSS) szemben is sérülékeny. A Chrome dokumentációja origin-engedélylistát ír le, az InfoQ szerint azonban nem világos, hogyan zárult le a bírálatban felvetett kérdés.

A gyakorlati átállásnak is vannak csapdái. Egy oEmbedről szóló WordPress-hibajegy szerint ha a befogadó oldal beállítja a `frame-sizing`-et, de a beágyazott oldalon hiányzik a meta címke, az iframe szó nélkül visszaáll az alapértelmezett 150 pixeles magasságra, és levágja a tartalmat. A hozzászóló arra jutott, hogy az átmenet alatt meg kell tartani a régi `postMessage`-megoldásokat is. A Chrome csapata a népszerű iframe-resizer könyvtárról átállóknak fokozatos bővítést javasol feature query-kkel. A Metabase bevezette az új módszert választható opcióként a dashboard-beágyazásaihoz, de alapértelmezésként megtartotta az iframe-resizert.

## Mit jelent ez a vállalkozásodnak

Minden cég, amely widgeteket, dashboardokat, fizetési űrlapokat vagy külső tartalmat ágyaz be, idővel megszabadulhat a törékeny átméretező szkriptektől. Egyelőre a biztonságos út az, ha a `frame-sizing` csak kiegészítésként szolgál a Chrome és az Edge felhasználóinak, a Firefox és a Safari számára megmarad a meglévő JavaScript-tartalék, az engedélyt pedig `frame-ancestors` szabályokkal kombinálják, hogy a beágyazott oldalak ne szivárogtassanak adatot ismeretlen webhelyeknek.

Forrás: [InfoQ](https://www.infoq.com/news/2026/12/chrome-154-iframe/), [Chrome for Developers](https://developer.chrome.com/blog/responsive-iframes), [W3C TAG review](https://github.com/w3ctag/design-reviews/issues/1223)
