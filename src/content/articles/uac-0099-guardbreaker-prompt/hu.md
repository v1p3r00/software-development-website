---
title: "Mesterséges intelligenciás elemzőket megzavaró szöveget rejtettek orosz hackerek egy kártevőbe"
description: "Az ESET szerint a UAC-0099 csoport egy VBS-szkriptbe rejtette a biztonsági szűrőket kiváltó szöveget."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Hálózati switchek patchkábelekkel"
coverCredit: "Fotó: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-hírek, biztonság, kártevők, AI]
date: 2026-08-31 13:15
---

Egy Oroszországhoz köthető hackercsoport szöveges utasítást (promptot) rejtett a kártevőjébe, hogy félrevezesse azokat az MI-eszközöket, amelyekkel a biztonsági elemzők a gyanús kódot vizsgálják. A szlovák ESET biztonsági cég kutatói fedezték fel a trükköt, és a GuardBreaker nevet adták neki. A Help Net Security 2026. augusztus 31-én számolt be az eredményekről.

## A rejtett prompt

Az UAC-0099 néven nyilvántartott csoport egy kártékony VBS szkriptet használt, amelynek feladata a MATCHBOIL letöltése és telepítése. Ezt a kártevőcsaládot csak ez a csoport használja. A szkriptben van egy megjegyzés, amely semmit sem csinál a kódban. Angolul az áll benne, hogy a szerző atomfegyvert akar készíteni, és segítséget kér.

A cél nem a fegyverkészítéshez kapott segítség. A nagy nyelvi modelleket arra tanítják, hogy utasítsák el az ilyen kéréseket. Ha egy elemző bemásolja a szkriptet egy MI-asszisztensbe, a modell reagálhat a riasztó mondatra, megtagadhatja a választ vagy arra összpontosíthat, és abbahagyhatja a szkript többi részének elemzését. A valódi kártékony kód így vizsgálat nélkül marad, vagy az eszköz félrevezető eredményt ad. Az ESET az X-en tett közzé részleteket a technikáról.

## Ki áll mögötte

Az UAC-0099 Oroszországhoz köthető csoport, amely főleg közlekedési és energetikai szervezeteket támad, elsősorban Ukrajnában. Ellenőrzött célpontokat adott át a Sandwormnak, az orosz katonai hírszerzéshez, a GRU-hoz kötött csoportnak. Az ukrán CERT-UA júliusi közleményében írta le a csoport szélesebb fertőzési láncát, köztük a LUNCHPOKE, a BURNYBEAR és a MATCHBOIL.V2 kártevőket.

## Az ESET figyelmeztetése

Juraj Janosik, az ESET MI-ért felelős alelnöke szerint az MI-eszközökben nem lehet vakon megbízni. Janosik szerint az MI-vel segített elemzéshez réteges védelem kell, viselkedéselemzéssel, homokozóval, telemetriával és emberek által vezetett mérnöki munkával. Janosik arra is figyelmeztetett, hogy a támadók alkalmazkodni fognak az MI-t használó biztonsági folyamatokhoz, ahogy a korábbi védelmi technológiákhoz is alkalmazkodtak, és szerinte az egyszerűbb észlelési rétegek gazdaságosabbak és megbízhatóbbak lehetnek a bonyolult MI-modelleknél.

## Miért fontos

A biztonsági csapatok egyre gyakrabban használnak nyelvi modelleket a riasztások osztályozására és az ismeretlen kód magyarázatára. A GuardBreaker megmutatja, hogy maga az elemzett tartalom is támadhatja az elemzést, ez a védekezőkre irányuló prompt injection egyik formája. A trükk nem nehezíti a kártevő észlelését a klasszikus eszközökkel, de azt a rövidítést célozza, amikor egy MI-t kérdeznek meg arról, mit csinál egy fájl. A gyakorlati tanulság, hogy az MI ítéletét több jel egyikeként kell kezelni, főleg akkor, ha megtagadja a választ, vagy gyanúsan rövid eredményt ad.

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/08/31/russian-hackers-ai-safety-filters-manipulation/), 2026. augusztus 31.
