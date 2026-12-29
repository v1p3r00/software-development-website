---
title: "OISK: nyílt forrású fémnyomtató, amely acélporral dolgozik"
description: "A német prototípus 60 wattos diódalézerrel nagyjából hat óra alatt nyomtatott ki egy rozsdamentes acél kishajót. A 200 wattos változat is elindult."
cover: "/images/library/lib-3dp-printer-3/cover.webp"
coverAlt: "3D nyomtató egy fablabban"
coverCredit: "Fotó: Adoscam / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Imprimante_3D.jpg"
tags: [it-hírek, 3d-printing, nyílt-forrás, fémnyomtatás]
date: 2026-12-29 07:07
image: /articles/oisk-open-source-metal-printer/share-hu.jpg
---

Az OISK Metal 3D Printer olyan fémnyomtató, amelynek a terveit bárki ingyen letöltheti és lemásolhatja. A Hackaday 2026. december 28-án mutatta be. A prototípus lézerrel olvasztja meg a rozsdamentes acélport, és nagyjából hat óra alatt már elkészített egy teljes, 463 rétegből álló próbadarabot.

## Kik állnak mögötte

Az OISK az Open Industrial Starter Kit rövidítése. A gépet az InMachines Ingrassia nevű cég tervezte és építette a Fab City Hamburg egyik kutatási projektjéhez. A projekt oldala szerint az a cél, hogy a fémnyomtatás az ipari gépek zárt és drága piacán kívül is elérhető legyen.

## Hogyan működik

Az eljárás neve lézeres porágyas olvasztás. Egy penge vékony fémporréteget terít el, a lézer megolvasztja benne az adott réteg alakját, a tálca lejjebb megy, és kezdődik elölről.

Az oxigén rontaná a forró fém minőségét, ezért a zárt kamrát nitrogénnel töltik fel. A projekt szerint az átöblítés után az oxigén szintje általában 0,5% alá csökken.

Kétféle fényforrással működhet:

- **60 wattos kék diódalézer:** mozgó kereten halad a por fölött. Ez a kipróbált változat.
- **200 wattos szálas lézer:** a sugarat tükrök irányítják. Ezzel 2026 decemberében készült el az első darab, egy tesztkocka.

A kipróbált anyag a 316L jelű rozsdamentes acél, a rétegek 0,075 mm vastagok. A Hackaday szerint a kész próbadarab egy Benchy, vagyis az a kis hajó, amellyel a 3D-nyomtatók tulajdonosai gyakran ellenőrzik a gépüket.

## Mi tölthető le

A tárolóban CAD-modellek, áramköri tervek, előzetes alkatrészlista, beállítások és interaktív összeszerelési útmutató van. A hardver fájljai CERN-OHL-W, a kézikönyv és a képek CC BY-SA 4.0 licencűek.

Nem minden kész. A firmware egy részének forráskódja még készül, a bekötési rajzok vázlatok, a szeletelőprogramot pedig most igazítják a géphez.

## Korlátok

A projekt kutatási prototípusnak nevezi a beállításait, és jelzi, hogy ez nem minősített gyártási folyamat. A diódás változat szűk tartományban működik jól. Egyes korábbi próbadarabok állandó, nagy energiánál néhány milliméteres magasság után rétegekre váltak. A szálas lézer beállításait még ki kell dolgozni.

Ne használj ilyen alkatrészt ott, ahol a törése sérülést okozhat. A gép teljes árát nem találtuk meg az olvasott oldalakon.

## A biztonság az első

A finom fémport veszélyes belélegezni, és meg is gyulladhat. A lézer egy pillanat alatt megvakíthat valakit, a szivárgó nitrogén pedig szagtalanul kiszoríthatja az oxigént egy kis helyiségből. A fejlesztők külön sátorban, légszűrővel működtetik a prototípust.

A Hackaday is arra figyelmeztet, hogy ehhez jóval több óvintézkedés kell, mint a szokásos műanyagos vagy gyantás nyomtatáshoz. Nem otthoni garázsba való.

## Mit jelent ez neked

Ha egyetemen, FabLabben vagy kis mérnöki cégnél dolgozol, a nyílt fájlokból a fémnyomtató minden részletét megismerheted, és saját beállításokat is kipróbálhatsz. Ha csak néhány fém alkatrészre van szükséged, egy nyomtatószolgáltatótól gyorsabban és biztonságosabban megkapod.

A csapat teljes tesztsorozatot tervez a szálas lézerrel, és a hiánytalan dokumentációt is ki akarja adni. Dátumot nem közölt.

Források: [Hackaday](https://hackaday.com/2026/12/28/open-source-laser-powder-bed-fusion-machine/), [OISK a GitHubon](https://github.com/Open-Industrial-Starter-Kit/metal-3d-printer)
