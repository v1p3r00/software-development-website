---
title: "Natívne responzívne iframy v Chrome stále nepodporuje Firefox ani Safari a otvárajú bezpečnostné otázky"
description: "CSS vlastnosť frame-sizing v Chrome 154 prispôsobí iframe obsahu, podporujú ju však len prehliadače na Chromiu a recenzenti varujú pred únikom údajov."
cover: "/images/library/lib-hw-monitor/cover.webp"
coverAlt: "Herný monitor zobrazujúci testovací obrazec"
coverCredit: "Foto: Lucasbosch / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:EIZO_Foris_FG2421_VGA_computer_monitor_displaying_test_pattern.png"
tags: [it-správy, webový-vývoj, softvér, prehliadače]
date: 2026-12-09 07:02
---

Weboví vývojári roky čakali na iframy, ktoré sa prispôsobia veľkosti obsahu bez obchádzok v JavaScripte. Chrome 154 to priniesol s novou CSS vlastnosťou `frame-sizing`, no viac než dva mesiace po vydaní funkcia stále funguje len v prehliadačoch postavených na Chromiu a recenzenti štandardov upozorňujú na bezpečnostné riziká. Stav zavádzania zhrnul portál InfoQ v článku zo 7. decembra.

Chrome 154 a Microsoft Edge 154 priniesli funkciu do stabilného kanála 22. septembra 2026, pričom Edge prevzal implementáciu Chrome v ten istý deň. Firefox ani Safari ju nezaviedli a Mozilla ani WebKit nezaujali k zámeru Chrome funkciu vydať žiadne stanovisko. Weby, ktoré potrebujú responzívne vložený obsah vo všetkých prehliadačoch, sa preto zatiaľ musia spoliehať na skripty posielajúce rozmery cez `postMessage`.

## Ako to funguje

Hostiteľská stránka nastaví na iframe vlastnosť `frame-sizing`. Povolené hodnoty sú `auto`, `content-width`, `content-height`, `content-inline-size` a `content-block-size`. Príklad z dokumentácie Chrome nastaví iframe na plnú šírku a jeho výšku prispôsobí obsahu:

```css
.embed {
  width: 100%;
  frame-sizing: content-height;
}
```

Vložený dokument s tým musí súhlasiť meta značkou v hlavičke:

```html
<meta name="responsive-embedded-sizing" content="allow-origins=*">
```

Pri vkladaní z iných domén môže `allow-origins` namiesto zástupného znaku vymenovať konkrétne pôvody vydavateľov. Vložená stránka po načítaní nahlási svoju veľkosť a pri neskoršej zmene rozloženia zavolá `window.requestResize()`. Špecifikácia vzniká v rámci CSS Box Sizing Module Level 4.

## Bezpečnostné obavy a problémy s prechodom

Pri júlovej revízii v skupine W3C Technical Architecture Group Daniel Clark z Microsoftu upozornil, že súhlas na strane iframu nie je obmedzený, a preto môže uniknúť informácia k škodlivej hostiteľskej stránke. Navrhol, aby prehliadače varovali vývojárov, keď sa funkcia použije bez ochrany `frame-ancestors` alebo `X-Frame-Options`. Podľa Anne van Kesteren z WHATWG, ktorého varovanie zaznelo v systéme CSS Working Group, je prístup s meta značkou zraniteľný aj voči cross-site scriptingu. Dokumentácia Chrome opisuje zoznam povolených pôvodov, podľa InfoQ však nie je jasné, ako sa otázka z revízie vyriešila.

Prechod má aj praktické úskalia. Tiket v jadre WordPressu k oEmbed zistil, že ak hostiteľská stránka pridá `frame-sizing`, ale vloženej stránke chýba meta značka, iframe sa potichu vráti k predvolenej výške 150 pixelov a obsah oreže. Záver tiketu: staré riešenia cez `postMessage` musia počas prechodu zostať. Tím Chrome odporúča tímom, ktoré prechádzajú z populárnej knižnice iframe-resizer, postupné vylepšovanie pomocou feature queries. Metabase pridal novú metódu ako voliteľnú pre vkladanie dashboardov, predvolene však ponechal iframe-resizer.

## Čo to znamená pre vašu firmu

Každá firma, ktorá vkladá widgety, dashboardy, platobné formuláre alebo obsah tretích strán, sa časom zbaví krehkých skriptov na zmenu veľkosti. Zatiaľ je bezpečné používať `frame-sizing` len ako vylepšenie pre používateľov Chrome a Edge, ponechať existujúce riešenie v JavaScripte pre Firefox a Safari a súhlas kombinovať s pravidlami `frame-ancestors`, aby vložené stránky neposielali údaje neznámym webom.

Zdroj: [InfoQ](https://www.infoq.com/news/2026/12/chrome-154-iframe/), [Chrome for Developers](https://developer.chrome.com/blog/responsive-iframes), [W3C TAG review](https://github.com/w3ctag/design-reviews/issues/1223)
