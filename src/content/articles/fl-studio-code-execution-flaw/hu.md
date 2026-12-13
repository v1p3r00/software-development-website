---
title: "Frissítést kér az FL Studio fejlesztője egy projektfájlokon keresztül kihasználható hiba miatt"
description: "Az Image-Line egy olyan hibát javított, amely a FruityLoops 2.7-től az FL Studio 2026.1-ig minden verziót érint. Egy preparált projektfájl kódot futtathatott."
cover: "/images/library/lib-creative-audio/cover.webp"
coverAlt: "Hangkeverőpult tolószabályzói"
coverCredit: "Fotó: Lchader / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Audio_mixer_close_up.jpg"
tags: [it-hírek, kreatív eszközök, biztonság, zenei produkció]
date: 2026-12-13 07:30
image: /articles/fl-studio-code-execution-flaw/share-hu.jpg
---

Az FL Studio zenei szoftvert fejlesztő Image-Line frissítésre kéri a felhasználókat, miután kijavított egy kódfuttatást lehetővé tevő sebezhetőséget, amely rendkívül sok kiadást érint. A hiba a FruityLoops 2.7-től az FL Studio 2026.1-ig minden verzióban megvan. A BleepingComputer csütörtöki beszámolója szerint elég volt megnyitni egy speciálisan összeállított projektfájlt ahhoz, hogy kód fusson a felhasználó gépén.

A javítás az FL Studio 2026.2-ben érkezett. A licenccel rendelkezőknek a cég „Lifetime Free Updates” szabályzata alapján ingyenes, és a próbaverziót használók is megkapják.

## Egy közös képfeldolgozó

A hiba egy bitmap-feldolgozóban van, amelyet az FL Studio a képek betöltésére használ. Ugyanezt a komponenst több bővítmény is igénybe veszi, köztük a BeepMap és a Harmor. Egy rosszindulatú .flp projekt vagy .zip projektarchívum, amely ezt a feldolgozót használó elemet tartalmaz, elindíthatja a kódfuttatást.

Az Image-Line szerint a hibát mesterséges intelligenciával támogatott elemzés tárta fel. Azt nem közölték, ki találta, és a beszámolóban CVE-azonosító sem szerepel.

A cég december 3-án tett közzé először figyelmeztetést a fórumán. Később e-mailben értesítette a felhasználókat a 2026.2-es verzió „fontos biztonsági javításáról”, a levél pedig gyorsan terjedni kezdett az X-en. A BleepingComputer megjegyzi, hogy a gyártók ritkán küldenek e-mailt helyi kódfuttatási hibák miatt, ha nincs bizonyíték aktív kihasználásra. Azt is kiemeli, hogy a kalózpéldányok használói nem kapják meg a levelet.

## Nincs megerősített támadás

A BleepingComputer nem tudott megerősíteni éles támadást. Az Image-Line közleménye szerint elvben mindig is lehetséges volt, hogy egy külső FL Studio projektfájl váratlan vagy rosszindulatú dolgot tegyen. A közlemény későbbi változata hozzáteszi, hogy 2026 végéig a cég ilyet soha nem látott. Ez a mondat a december 3-i fórumbejegyzésben még nem szerepelt.

A BleepingComputer megkérdezte az Image-Line-t, kihasználták-e a hibát, ki fedezte fel, és sebezhetők-e az érintett bővítmények más zenei szerkesztőprogramokban is. A cég a cikk megjelenéséig nem válaszolt.

## Eltűntek a régi telepítők

Az Image-Line a 2026.2 előtti összes verzió telepítőjének terjesztését is leállította. A meglévő telepítések tovább működnek. A cég szerint a már letöltött régi telepítők ugyanúgy telepíthetők és aktiválhatók, mint korábban.

A döntést többen bírálták. A KVR Audio fórumán egy Harmor-tulajdonos azt kifogásolta, hogy a tudásbázis név szerint említi a Harmort, de nem írja le, hogy a bővítmény VST-változata érintett-e. Egy Reddit-felhasználó szerint a régi telepítők visszavonása harmadik féltől származó letöltőoldalak felé terelheti az embereket, ahol kártevő is lapulhat.

Maga a 2026.2 egyébként rendes funkciófrissítés. A Mixdown szerint bekerült a PitchHiker hangmagasság-korrekciós bővítmény, a Pressure mastering kompresszor, a gitár- és zongorasávval bővített hatsávos szétválasztás, és keverősávonként már 25 insert effekt is használható.

## Mit jelent ez a vállalkozásodnak

Stúdiók, ügynökségek és iskolák gyakran cserélnek projektfájlokat zenészek, ügyfelek és diákok között. Ezért a projektfájl valós támadási útvonal.

- Minden FL Studio-telepítést frissíts legalább a 2026.2-es verzióra, kizárólag az Image-Line hivatalos letöltőoldaláról.
- Verziótól függetlenül ne nyiss meg ismeretlen vagy nem megbízható forrásból származó .flp fájlt vagy tömörített projektarchívumot.
- Ha kompatibilitási okból régebbi verzió kell, azt a gépet különítsd el, és csak saját készítésű projekteket nyiss meg rajta.
- Ne keress régi telepítőt külső oldalakon. Ezek gyakori terjesztési csatornái a kártevőknek.

Forrás: [BleepingComputer](https://www.bleepingcomputer.com/news/security/fl-studio-tells-users-please-update-to-fix-code-execution-flaw/), [Mixdown](https://mixdownmag.com.au/news/image-line-adds-pitch-correction-and-a-mastering-compressor-in-fl-studio-2026-2/)
