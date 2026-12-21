---
title: "Tesztelhető az SVT-AV2, az első nyílt forráskódú AV2-kódoló"
description: "Megjelent az SVT-AV2 korai, v0.1-rc2 jelű változata az AOMedia égisze alatt. Streamingre, videóhívásra és állóképekre készül, de még sok funkció hiányzik."
cover: "/images/library/lib-creative-video-edit-2/cover.webp"
coverAlt: "Filmes hallgatók vágnak a munkaállomásaikon"
coverCredit: "Fotó: Faculty of Dramatic Arts in Belgrade / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Editing_Department_of_Faculty_of_Dramatic_Arts_in_Belgrade,_students_work_(1).jpg"
tags: [it-hírek, videókészítés, nyílt forráskód, videokodek]
date: 2026-12-21 07:27
image: /articles/svt-av2-open-source-encoder/share-hu.jpg
---

Korai, tesztelésre szánt formában bárki számára elérhető lett az SVT-AV2 nyílt forráskódú videokódoló, számolt be róla szombaton, december 19-én a Phoronix. A projekt az SVT-AV1 kódoló utódja, és az Alliance for Open Media (AOMedia) hivatalos projektjeként fejlesztik, a háttérben többek között az Intellel. A jelenlegi változat a v0.1-rc2 jelölést viseli, a forráskód nyilvános az AOMediaCodec szervezet GitHub-oldalán.

Az AV2 az AV1 utódja, vagyis annak a jogdíjmentes videoformátumnak a következő generációja, amelyet az AOMedia tagjai támogatnak. Az AV2 specifikáció 1.0-s változata idén, 2026-ban jelent meg. A Phoronix szerint az SVT-AV2 fejlesztése néhány hónappal az első nyilvános kiadás előtt indult.

## Mit tud most a kódoló

Az SVT-AV2 ugyanarra a széles felhasználási körre készül, mint elődje. A Phoronix felsorolása szerint a célterületek a lekérhető videó (video on demand), a valós idejű kommunikáció, például a videohívások, az élő streaming és az állóképek. A csomagban van egy `svtav2` nevű parancssori kódoló is, ezzel lehet a legegyszerűbben kipróbálni a kódot asztali gépen vagy szerveren.

A szoftver BSD-3-Clause-Clear licencet kapott. Ez megengedő licenc, a cégek beépíthetik a kódolót saját termékeikbe és szolgáltatásaikba, akár üzleti célra is, ha megtartják a licencszövegeket.

## Ami még hiányzik

A projekt láthatóan a kezdeteknél tart. A Phoronix több, még nem elkészült funkciót is felsorol:

- filmszemcse-szintézis
- HDR-metaadatok
- színleírás-jelzés
- átméretezés és referenciaskálázás
- váltókockák (switch frames)
- veszteségmentes kódolás
- szegmentálás

Ezek közül több fontos az éles munkában. A HDR-metaadatok és a színjelzés a legtöbb mai streamingkínálathoz kell, a filmszemcse-szintézis pedig az egyik eszköz, amellyel a kódolók bitrátát spórolnak a szemcsés mozis felvételeken. Amíg ezek nem készülnek el, az SVT-AV2 inkább tesztkörnyezet, és arra jó, hogy elkezdjék mérni az új formátumot, éles videók kiadására még nem.

## Miért számít az SVT név

Az SVT-családnak van előélete. Az SVT-AV1 szintén Intel-vezetésű projektként indult, aztán az egyik legelterjedtebb AV1-kódoló lett, ma már az AOMedia gondozza. Arról ismert, hogy jól skálázódik a sok processzormagon, ezért népszerű a szerveroldali kódolásban. Ha az SVT-AV2 hasonló utat jár be, az AV2 már élete elején kap egy ingyenes, éles használatra alkalmas kódolót, ez pedig rendszerint gyorsítja a streamingszolgáltatók és az eszközök átállását.

Michael Larabel, a Phoronix alapítója azt írja, hogy az SVT-AV2-t a fejlődésével párhuzamosan teljesítménytesztekkel is méri majd, ahogy az SVT-AV1 sebességét is évek óta követi. Ezek az adatok adják majd az első független képet arról, mennyire gyors a kódoló, és hogyan teljesít az AV1-hez képest.

## Mit jelent ez a vállalkozásodnak

- Aki videóplatformot, e-learning oldalt vagy videokonferencia-szolgáltatást üzemeltet, már most, licencköltség nélkül elkezdheti az AV2-es kísérleteket, és felépítheti a tesztfolyamatokat, mielőtt a formátum tömegesen megjelenik a böngészőkben és az eszközökön.
- Éles bevezetést még ne tervezz. Már a hiányzó HDR- és színfunkciók miatt is kiesik a legtöbb üzleti videókínálat.
- Minden új kodeknél a kódolás költsége a fő kérdés. Érdemes figyelni a közelgő méréseket, mert az AV2 tömörítési előnye csak akkor térül meg, ha a kódolási idő és a hardverköltség elfogadható marad.
- A megengedő BSD-licenc egyszerűvé teszi a jogi átvilágítást, ha később termékbe építenéd a kódolót.

Forrás: [Phoronix](https://www.phoronix.com/news/SVT-AV2-Available), [SVT-AV2 a GitHubon](https://github.com/AOMediaCodec/SVT-AV2)
