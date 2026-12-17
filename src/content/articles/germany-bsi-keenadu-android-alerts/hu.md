---
title: "A német BSI egy kártevő hátsó ajtaján át figyelmezteti a fertőzött Android-tabletek tulajdonosait"
description: "A BSI szerda óta figyelmeztetést jelenít meg a Keenadu firmware-kártevővel fertőzött olcsó Android-tableteken, magának a kártevőnek a csatornáját használva."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "Térfigyelő kamerák egy tető szélén"
coverCredit: "Fotó: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-hírek, biztonság, kártevők]
date: 2026-12-17 07:24
image: /articles/germany-bsi-keenadu-android-alerts/share-hu.jpg
---

A német Szövetségi Információbiztonsági Hivatal (BSI) szerdán, december 16-án kezdett el közvetlenül a Keenadu kártevővel fertőzött Android-eszközökön biztonsági figyelmeztetéseket megjeleníteni. A Keenadu egy hátsó ajtó, amely gyárilag, a firmware-be építve érkezik olcsó tabletekre. A hivatal a kártevő saját kommunikációs csatornáján küld parancsokat, így maga a kártevő rajzolja ki a figyelmeztetést a képernyőre. A BSI [közleménye](https://www.bsi.bund.de/DE/Service-Navi/Presse/Pressemitteilungen/Presse2026/260316_BSI_informiert_Betroffene_Keenadu.html) szerint először fordul elő, hogy közvetlenül a felhasználók eszközén figyelmeztet.

## Mi az a Keenadu

A Keenadut a Kaspersky hozta nyilvánosságra 2026 februárjában. A cég szerint a firmware összeállításakor juttatták a rendszerbe, ellátási lánc elleni támadás keretében. A fertőzött firmware egy része érvényes aláírással rendelkezett, és vezeték nélküli frissítéssel került az eszközökre. A kód beépül a Zygote nevű Android-folyamatba, amely minden alkalmazást elindít, így minden appban fut belőle egy példány. A kutatók szerint gyakorlatilag korlátlan irányítást ad az áldozat eszköze felett. A [The Hacker News](https://thehackernews.com/2026/12/germany-sends-security-alerts-to.html) szerint eddig főleg hirdetési csalásra és keresések átirányítására használták.

A Sophos március 4-ig több mint 500 fertőzött eszközt számolt meg, közel 50 olcsó modellen, 40 országban. A Kaspersky saját adatai szerint 2026 első tíz hónapjában több mint 220 ezer észlelés történt. A BSI nem árulta el, hány németországi eszközt ért el.

## Hogyan működik a figyelmeztetés

A művelet májusban indult. A BSI-törvény 16. szakasza alapján a hivatal arra kötelezte a német internetszolgáltatókat, hogy a fertőzött eszközök és a támadók vezérlőszerverei közötti forgalmat a BSI saját, úgynevezett sinkhole szervereire irányítsák át. A támadók így elveszítik a hozzáférést, és további kártevő sem tölthető le. Az intézkedést a szövetségi adatvédelmi biztos jóváhagyta, a Deutsche Telekom Security pedig támogatja. A kapcsolódási naplókat legfeljebb három hónap után törlik.

A figyelmeztetés egy sáv, amelyet 15 másodpercig nem lehet bezárni. Ezután az állapotsorban marad egy emlékeztető, az eszköz nyelvétől függően németül vagy angolul. Amíg a fertőzés fennáll, újra megjelenik, legkorábban nyolc órával az előző után. A valódi értesítés soha nem kér koppintást, jelszót vagy banki adatot.

A figyelmeztetés nem távolítja el a kártevőt. Ha egy tableten nem jelenik meg, az még nem bizonyítja, hogy tiszta, mert csak azok az eszközök kapják meg, amelyek kártevője kapcsolatba lép a sinkhole-lal. Claudia Plattner, a BSI elnöke szerint a mobileszközök egyre gyakrabban válnak kibertámadások célpontjává. Ugyanezt a technikát 2024-ben a BADBOX botnet ellen is bevetették, akkor legalább 30 ezer németországi eszközt vágtak le.

## Mit tegyenek a tulajdonosok

A BSI azt tanácsolja, hogy az érintettek kapcsolják ki a wifit és a mobiladatot, ne írjanak be jelszót vagy banki adatot az eszközön, és kérdezzék meg a gyártót, van-e tiszta firmware a pontos modellhez. Az e-mail-, Google-, banki és egyéb fiókok jelszavát egy másik, megbízható eszközről kell megváltoztatni. A víruskeresés és a gyári visszaállítás nem segít, mert a Keenadu a firmware-ben van. Ha nincs tiszta frissítés, az eszközt le kell cserélni. A BSI akkor tekinti tisztának az eszközt, ha két napig nem jelenik meg újabb figyelmeztetés.

## Mit jelent ez a vállalkozásodnak

- Az ismeretlen márkájú olcsó tabletek, amelyeket kioszkként, pénztárképernyőként vagy közös eszközként használsz, valós kockázatot jelentenek. Olyan gyártótól vásárolj, amely firmware-frissítéseket ad ki, és vezess nyilvántartást a használt modellekről.
- Az ilyen eszközöket tartsd távol a céges fiókoktól és a belső hálózattól, vagy különítsd el őket egy külön hálózaton.
- Ha egy munkatárs céges eszközön látja a BSI figyelmeztetését, minden rajta használt fiókot tekints kompromittáltnak, és egy tiszta gépről állíts be új jelszavakat.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/germany-sends-security-alerts-to.html), [BSI](https://www.bsi.bund.de/DE/Service-Navi/Presse/Pressemitteilungen/Presse2026/260316_BSI_informiert_Betroffene_Keenadu.html), [Kaspersky Securelist](https://securelist.com/keenadu-android-backdoor/118913/)
