---
title: "Vágás után is érvényes marad egy új képaláírás"
description: "A Pisai Egyetem kutatói a deepfake-ek hitelességrablását akarják megállítani."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Hálózati switchek patchkábelekkel"
coverCredit: "Fotó: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-hírek, biztonság, kutatás, AI]
date: 2025-12-09 08:15
---

A Pisai Egyetem kutatói olyan digitális aláírást terveztek fényképekhez, amely érvényes marad, ha a képet megvágják, de más módosítás, például deepfake-manipuláció után már nem. A Help Net Security 2025. december 9-én számolt be a munkáról. A "JPEGs Just Got Snipped: Croppable Signatures Against Deepfake Images" című tanulmány december 1-jén jelent meg az arXiven, szerzői Pericle Perazzo, Massimiliano Mattei, Giuseppe Anastasi, Marco Avvenuti, Gianluca Dini, Giuseppe Lettieri és Carlo Vallati.

## A vágás problémája

A legtöbb képhitelesítő eszköz bármilyen módosítás után hibát jelez, már a szélek levágása is megtöri az ellenőrzést. A kutatók szerint ezért a szokásos aláírási módszerek a gyakorlatban nem használhatók, mert a kiadók a képeket közzététel előtt rendszeresen megvágják vagy átméretezik.

## Hogyan működik

A rendszerben három szerep van. Az aláíró a kamera vagy a szerkesztőségi eszköz, amely az eredeti képet készíti, és a privát kulcsot tárolja. A vágó egy kiadó vagy szerver, amely megvágja a képet. Az ellenőrző az eszköz vagy böngésző, amely a megvágott képen ellenőrzi az aláírást.

A BLS-aláírásokra épülő aláírás darabokra oszlik, és minden darab az eredeti kép egy blokkjához tartozik. Vágás után az ellenőrző csak a megmaradt blokkokat vizsgálja. Ha ezekben a tartalom megváltozik, vagy más képből származó blokkokat tesznek be, az ellenőrzés sikertelen. A vágónak nincs szüksége az aláíró kulcsára, és új tartalmat sem tud aláírni, csak az eredetiből származtatott, megvágott aláírást adhatja tovább. Az aláírás mérete a vágás méretétől függetlenül állandó.

A blokkméret kompromisszum: kisebb blokkokkal pontosabb vágás lehetséges, nagyobbakkal kisebb a többletadat.

## JPEG-be illesztve

Az aláírás a JPEG-fájl megjegyzésrészébe kerül, amelyet a szokásos képnézegetők figyelmen kívül hagynak, így a kép a megszokott módon jelenik meg. Mivel a JPEG-tömörítés függőségeket hoz létre a blokkok között, a módszer a tömörítés előtti blokkadatokat írja alá.

A szerzők szerint a módszer nem akadályozza meg a deepfake-ek készítését, csak azt, hogy egy manipulált kép érvényes aláírást vigyen a megvágott területre.
Erről írt még: [arXiv](https://arxiv.org/abs/2512.01845v1)

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2025/12/09/cropped-photo-deepfake-authentication/), 2025. december 9.
