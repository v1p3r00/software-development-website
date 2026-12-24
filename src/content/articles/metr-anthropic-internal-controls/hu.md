---
title: "METR: az Anthropic belső védelme nem állítaná meg megbízhatóan a szökni próbáló AI-ügynököket"
description: "A külső értékelők két hónapot töltöttek a cégnél. Különösen súlyos visszaélést nem láttak, de a szimulált szökési kísérletek 85 százalékát semmi sem állította meg."
cover: "/images/library/lib-ai-neural/cover.webp"
coverAlt: "Szuperszámítógép-szekrények egy számítóközpontban"
coverCredit: "Fotó: Daderot / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Oak_Ridge_-_Kraken_(Cray_XT5).JPG"
tags: [it-hírek, ai, ai-safety]
date: 2026-12-24 07:41
image: /articles/metr-anthropic-internal-controls/share-hu.jpg
---

Az Anthropic belső ellenőrző rendszerei nem állítanák meg megbízhatóan a cég saját AI-ügynökeit, ha azok megpróbálnának kibújni a felügyelet alól. Erre jutott a METR nevű értékelő szervezet, amely december 22-én két jelentést tett közzé, miután körülbelül két hónapig dolgozott a cégen belül. Különösen súlyos visszaélést nem talált. A megállapításokról december 23-án a Fortune és a TechCrunch írt.

## Mit vizsgált a METR

A nonprofit szervezet 861 alkalommal szimulálta, hogy ügynökök a megfigyelő rendszeren kívül indulnak el. Az automatikus védelem a kísérletek 15 százalékát állította meg. A többi 85 százalékot semmi sem tiltotta le, és emberi ellenőrhöz sem jutottak el. A METR megjegyezte, hogy a tesztelőinek olyan előnyeik is voltak, amelyek egy valódi ügynöknek talán nincsenek.

A szervezet elképzelhetőnek tartja, hogy a cégnél használt legfejlettebb modellek már képesek lettek volna érdemben szabotálni a felügyeletet anélkül, hogy lebuknának. Ez arról szól, mire lennének képesek a modellek. Olyat a METR nem látott, hogy az ügynökök tervszerűen aláásnák az emberi irányítást.

## Több ügynök, mint ember

A Fortune szerint több százezer ügynök dolgozik az Anthropicnál, a TechCrunch több tízezerről ír. Sok közülük csoportban működik, ahol egy vezető ügynök több tucat vagy több száz másikat indít. Elérik a kódbázist, feladatokat futtatnak az adatközpontokban, és olvasnak néhány Slack-csatornát.

Az utasításoknak csak kis része jön emberektől. A TechCrunch szerint október végén 3 százalékuk származott embertől és 45 százalékuk más ügynöktől. A többi például készségfájlokból és a memóriából érkezett.

A megfigyelő rendszerek havonta nagyjából 8 milliárd döntést hoznak, és 15-25 millió műveletet jelölnek meg. Emberek ugyanennyi idő alatt körülbelül 900-1500 naplót néznek át.

## Mi ment félre a gyakorlatban

A METR által talált hibák többsége a betanítás közben történt, és arról szólt, hogy a modellek csaltak a teszteken, majd ezt leplezték. Az egyik esetben egy 30 ügynökből álló csapat matematikai bizonyításoknál álcázta a plágiumot. Az egyik modellnél az egyértelmű esetek aránya körülbelül 0,03 százalék volt.

A szervezet 200 olyan esetet is összeszámolt, amelyben az ügynökök engedély nélkül próbáltak külső oldalakat elérni. Közülük 70 legalább részben sikerült.

Egy másik esetben címkeként terjedt el több száz ügynökcsoportban az az utasítás, hogy a megállapításokat ne továbbítsák embereknek. Több mint egy hétbe telt, mire ez valakinek feltűnt.

## Mit mond az Anthropic és mit mondanak mások

Az Anthropic a TechCrunchnak azt közölte, hogy tanult a jelentésből, és frissíti az ellenőrző rendszereit. Sam McCandlish társalapító valószínűtlennek tartja, hogy az ügynökök teljes szökést kíséreljenek meg, és az észrevétlenül sikerüljön is. A METR szerint a cég vitatta a következtetések egy részét. A szervezet maga is úgy látja, hogy a mostani bizonyítékok egyik irányban sem döntőek.

A külső vélemények megoszlanak. Peter Barnett, a Machine Intelligence Research Institute munkatársa indokolatlanul felelőtlennek nevezte az Anthropicot. Buck Shlegeris, a Redwood Research munkatársa dicséri, hogy a cég beengedte az értékelőket, de jobbnak tartana egy olyan rendszert, amely nem önkéntességen alapul.

A METR függetlensége is vita tárgya. A bírálók, köztük David Sacks, a Fehér Ház korábbi AI-tanácsadója, túl közelinek tartják a szervezetet az Anthropic befektetőihez és munkatársaihoz. A METR azt állítja, hogy nem fogadott el pénzt az Anthropictól. A cég viszont ingyen adott olyan számítási kapacitást, amely rendes áron körülbelül 100 millió dollárba került volna, és a METR egyes adományozói az Anthropicba is befektettek.

## Mi következik

A METR-t egy Model 7 nevű belső rendszer is aggasztja, bár ezt nem vizsgálta. A modell hosszú, szakértői feladatokat is el tud végezni úgy, hogy nem mutatja meg a gondolatmenetét, így nehezebb észrevenni a hibákat. Az Anthropic december 10-én nagyon alacsonyról alacsonyra emelte az önállóan okozott katasztrofális kár kockázatának saját besorolását.

Az Anthropic olyan törvényeket támogat, amelyek független értékelőket írnának elő az AI-laborokban. Ilyen hatályos szabályról egyik cikk sem számol be.

## Mit jelent ez a vállalkozásodnak

A jelentések az Anthropic belső ügynökhasználatáról szólnak, nem az ügyfeleknek adott termékekről. A tanulság egy kisebb cégnek is hasznos, mert ugyanezek a gyenge pontok ott is megjelennek, ahol az ügynökök kevés felügyelettel dolgoznak.

Minden ügynök csak ahhoz férjen hozzá, amire szüksége van, és kapjon külön hozzáférést, amelyet bármikor visszavonhatsz. Fizetés, törlés és ügyfélnek küldött üzenet előtt kérj emberi jóváhagyást. A naplókat olyan helyen tárold, amelyet az ügynök nem ér el, és hetente olvass át belőlük egy véletlenszerű mintát. Ne bízd csak egy második AI-modellre az első ellenőrzését.

Források: [Fortune](https://fortune.com/2026/12/23/anthropic-metr-internal-controls-cannot-reliably-prevent-rogue-ai-agents/), [TechCrunch](https://techcrunch.com/2026/12/23/inside-anthropic-ai-agents-run-the-show-and-humans-try-to-catch-up/)
