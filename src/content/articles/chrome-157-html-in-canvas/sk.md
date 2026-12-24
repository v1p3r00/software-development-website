---
title: "Chrome 157 umožňuje vývojárom vkladať živé HTML priamo do plátna canvas"
description: "Rozhranie HTML-in-Canvas je v Chrome predvolene zapnuté. Text sa dá označiť aj prečítať čítačkou, Firefox a Safari ho však zatiaľ nepodporujú."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Delená ergonomická klávesnica na programovanie"
coverCredit: "Foto: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-správy, web-development, browsers]
date: 2026-12-24 07:21
image: /articles/chrome-157-html-in-canvas/share-sk.jpg
---

Chrome 157 predvolene zapína rozhranie HTML-in-Canvas, vďaka ktorému môžu weboví vývojári kresliť funkčné prvky HTML do elementu `<canvas>`, teda na plátno. InfoQ funkciu podrobne opísal 22. decembra. Tím prehliadača Chrome v Googli oznámil stabilnú verziu 26. októbra, približne po dvoch rokoch experimentov a po verejnom skúšobnom období.

## Aký problém rieši

Canvas je kresliaca plocha na webovej stránke. Využívajú ju grafické nástroje, mapy, hry a 3D scény, pretože je rýchla a dáva úplnú kontrolu nad každým pixelom. Prehliadač v nej však vidí iba obrázok. Text sa nedá označiť, čítačka obrazovky ho neprečíta a nenájde ho ani vyhľadávanie na stránke, pokiaľ vývojár nepripraví osobitnú náhradu.

Mnohé tímy doteraz umiestňovali nad plátno bežné HTML alebo používali knižnicu, napríklad html2canvas. Tá má podľa InfoQ po kompresii asi 45 kB a vytvorí jednorazový obrázok, nie živý prvok.

S novým rozhraním zostávajú formuláre, tlačidlá a texty na plátne skutočnými prvkami. Oznámenie Chrome medzi zachovanými funkciami uvádza označovanie textu, kopírovanie, automatické dopĺňanie, preklad, rozšírenia prehliadača a strom prístupnosti.

## Ako to funguje

Základný postup má dva kroky. Vývojár pridá plátnu atribút `content="drawable"` a prvky v ňom označí atribútom `drawable`. Volanie `drawElementImage()` potom prvok vykreslí na zvolené miesto 2D plátna.

Pri WebGL a WebGPU sa z prvku stane textúra, ktorú možno umiestniť na 3D objekt. Vývojár vtedy môže prehliadaču cez `updateElementGeometry()` oznámiť, kde sa prvok nachádza, aby kliknutia smerovali na správne miesto. V 2D sa to deje automaticky.

Počas skúšobného obdobia sa menili názvy. Z pôvodného atribútu `layoutsubtree` sa stal `content="drawable"` a Chrome 155 upravil metódy pre WebGL a WebGPU. Staršie príklady a návody preto už nemusia fungovať.

## Knižnice sa už prispôsobujú

Three.js má experimentálnu podporu. HTML ako textúru dokážu použiť aj PlayCanvas, Babylon.js a od verzie 8.19.0 aj PixiJS. Google upozorňuje, že tieto knižnice nevyvíja ani nepodporuje.

## Ostatné prehliadače

Edge 157 získava funkciu cez spoločné jadro Chromium. Firefox a Safari ju implementovanú nemajú. Podľa InfoQ jadro WebKit, na ktorom stojí Safari, označilo svoj postoj k návrhu za podporný. Mozilla má výhrady ku kompatibilite a obáva sa aj takzvaného fingerprintingu, teda rozpoznávania návštevníkov podľa drobných rozdielov vo vykresľovaní stránky.

Návrh je v procese skupiny WHATWG, ktorá spravuje štandard HTML, v 3. fáze. InfoQ spomína aj obavy z diskusie na Hacker News, ktoré sa týkajú prístupnosti a možného zneužitia.

## Čo to znamená pre vašu firmu

Bežný firemný web túto funkciu nepotrebuje. Zaujímavá je vtedy, ak prevádzkujete konfigurátor produktov, online editor, mapu, dátový panel alebo hru v prehliadači, ktorá kreslí svoje rozhranie na plátno.

Ak je to váš prípad, preberte s vývojármi tieto body:

- Zatiaľ ju berte ako doplnok. Návštevníci s Firefoxom a Safari potrebujú funkčnú alternatívu, napríklad súčasnú vrstvu HTML. Podporu možno podľa príručky Chrome overiť tak, že plátnu nastavíte hodnotu `content` a prečítate ju späť.
- Začnite tam, kde je dnes prístupnosť slabá, napríklad pri formulároch a popisoch na plátne.
- Testujte s čítačkou obrazovky a klávesnicou. Rozhranie prístupný obsah umožňuje, stránka však musí byť aj tak dobre postavená.
- Pred väčším prepisovaním sledujte vývoj štandardu, pretože názvy metód sa už raz zmenili.

Zdroje: [InfoQ](https://www.infoq.com/news/2026/12/chrome-html-in-canvas/), [Chrome for Developers](https://developer.chrome.com/blog/html-in-canvas)
