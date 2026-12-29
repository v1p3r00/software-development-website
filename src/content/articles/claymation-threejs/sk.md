---
title: "Claymation vytvára 3D scény v štýle plastelínových filmov pomocou three.js"
description: "Bezplatná súprava nechá programovacieho agenta postaviť scénu podľa textu, bez AI na video. Vo vlastnom teste boli dobré tri výsledky z desiatich."
cover: "/images/library/lib-creative-drawing-tablet/cover.webp"
coverAlt: "Ilustrátor kreslí na perovom displeji"
coverCredit: "Foto: David Revoy / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Penciling_on_Wacom_Cintiq_13HD_by_David_Revoy.jpg"
tags: [it-správy, 3d-graphics, three-js, ai-agenti]
date: 2026-12-29 07:11
image: /articles/claymation-threejs/share-sk.jpg
---

Claymation je bezplatná súprava nástrojov, ktorá pomocou 3D knižnice three.js vytvára scény podobné plastelínovým filmom. Na GitHube ju pod licenciou MIT zverejňuje fournarin. Podľa stránky projektu sa 28. decembra 2026 dostala na prvé miesto na Hacker News.

## Ako to funguje

Scénu opíšete programovaciemu agentovi, napríklad Claude Code, Codex alebo Cursor. Projekt uvádza ako príklad plastelínovú mačku, ktorá spí na parapete, zatiaľ čo po skle steká dážď. Agent napíše kód, vytvorí obrázky, skontroluje ich podľa zoznamu a opraví chyby.

Každý tvar vzniká v kóde. Súprava nesťahuje hotové modely a nepoužíva AI na generovanie videa. Dojem skutočnej plastelíny vytvárajú preliačiny, odtlačky prstov, teplé svetlo a efekt objektívu, vďaka ktorému scéna vyzerá ako malá kulisa. Postavičky menia polohu len dvanásťkrát za sekundu, čo dáva typický trhaný pohyb.

Výsledkom môže byť obrázok, slučka vo formáte MP4, WebP alebo GIF, živá scéna na webe alebo malá hra v prehliadači. V jednej z priložených ukážok skáče žaba po listoch lekna.

## Funguje aj bez AI

Na webe projektu je kresliaci nástroj, ktorý ide v prehliadači aj v telefóne. Nakreslíte tvar a zmení sa na plastelínovú postavičku. Podľa projektu sa nič neodosiela na server.

Vývojári si môžu súpravu nainštalovať aj z npm a písať scény ručne. Jedna z hotových ukážok, plávajúci ostrov pre webovú stránku, stiahne spolu s three.js asi 210 KB. Mimo obrazovky sa zastaví a nehýbe sa ani u návštevníkov, ktorí majú v zariadení nastavené obmedzenie pohybu.

## Otvorene zverejnené testy

Projekt obsahuje skúšku s desiatimi zadaniami a zverejňuje všetky výsledky vrátane slabých. Tri majú hodnotenie dobré, päť prijateľné a dve slabé. Jedna scéna trvala približne 3 až 13 minút. Pre všetky svoje testy projekt udáva rozpätie 3 až 21 minút.

Vydaril sa robot polievajúci rastlinu, miska ramenu a narodeninová torta. V nočnej scéne s majákom však vlny podľa hodnotenia vyzerali ako biele klobásy. Ide o vlastné hodnotenie projektu, berte ho preto ako orientáciu a nie ako nezávislý test.

## Požiadavky a obmedzenia

- Na renderovanie s agentom potrebujete Node 22.20 alebo novší a na video aj ffmpeg.
- Verzia pre príkazový riadok vyžaduje three.js 0.162. Na webe fungujú aj novšie vydania.
- Podrobné scény sa pred prvým obrázkom niekoľko sekúnd pripravujú.
- Ruky a ľudské tváre sa darí zobraziť len ťažko.

Sama stránka projektu priznáva, že na dav, skutočnú tvár alebo let kamery nad mestom je vhodnejší model na generovanie videa.

## Čo to znamená pre vašu firmu

Malá plastelínová scéna môže dať úvodnej stránke, pozdravu alebo predstaveniu produktu vlastný charakter bez kupovania videí z fotobanky. Keďže scéna je kód, zmeníte jednu farbu alebo predmet a zvyšok ostane rovnaký. Licencia MIT dovoľuje komerčné použitie, ak zachováte jej text.

Začnite jednou krátkou slučkou. Vyskúšajte ju na staršom telefóne, zmerajte čas načítania a pripravte náhradný statický obrázok. Súpravu najprv nainštalujte do samostatného priečinka a pred schválením si prečítajte, čo chce agent spustiť. K tomu si pripočítajte náklady na používanie agenta.

Zdroje: [claymation na GitHube](https://github.com/fournarin/claymation), [zverejnené testy](https://github.com/fournarin/claymation/blob/main/evals/README.md)
