---
title: "4,8 GB-ba sűrített egy 26 milliárd paraméteres AI-modellt a Fermion"
description: "A Neutrino-2 ventilátor nélküli MacBook Airen is elfut, és a fejlesztője szerint megőrzi az eredeti pontosságának 98,8 százalékát. Független mérés még nincs."
cover: "/images/library/lib-hw-laptop-2/cover.webp"
coverAlt: "Szervizeléshez szétszedett laptop"
coverCredit: "Fotó: Solutionservice21 / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Laptop_open_servicing.jpg"
tags: [it-hírek, ai, open-models]
date: 2026-12-26 07:36
image: /articles/neutrino-2-26b-in-4-8-gb/share-hu.jpg
---

A Fermion Research kiadta a Neutrino-2-t, egy 26,4 milliárd paraméteres érvelő modellt, amely mindössze 4,8 GB helyet foglal. A cég szerint egy 16 GB memóriás, M5-ös MacBook Airen másodpercenként akár 102 tokent is előállít, pedig ebben a laptopban nincs ventilátor. A Notebookcheck december 24-én írt a modellről, és kiemelte, hogy minden mérést maga a Fermion végzett, külső fél még egyiket sem ellenőrizte.

## Egy másik modell tömörített változata

A Neutrino-2-t nem a nulláról tanították. A Thinking Machines Lab Inkling-2-Mini nevű modelljének tömörített változata. Az eredeti teljes, 16 bites pontossággal 52,14 GB, a kisebb hivatalos kiadás 19,53 GB. A Neutrino-2 ez utóbbinál is nagyjából négyszer kisebb.

A modell súlyai azok a számok, amelyeket a tanítás során megtanult. Ha ezeket kevesebb biten tárolják, a fájl összemegy, de a pontosságból általában elvész valamennyi. A Fermion szerint a szokásos, kevés bites formátumok nem illettek az Inkling-2-Mini ciklikus felépítéséhez, ezért saját futtatókódot írtak hozzá.

## Mit mutatnak a cég saját mérései

A Fermion kilenc teszten vetette össze a tömörített modellt a hivatalos kiadással. Az átlag 86,97 százalék lett a 88,01 százalékkal szemben. Innen jön a 98,8 százalékos megőrzött pontosság.

- **MATH-500 (matematika):** mindkettő 98,40 százalék
- **HumanEval+ (programozás):** 93,29 a 92,68 százalékkal szemben
- **MMLU-Pro (általános tudás):** 82,20 a 84,05 százalékkal szemben
- **IFEval (utasítások követése):** 89,65 a 92,98 százalékkal szemben
- **GPQA-Diamond (nehéz természettudományos kérdések):** 78,79 a 85,61 százalékkal szemben

Az átlag mögött nagy a szórás. A matematika és a kódolás szinte sértetlenül átvészelte a tömörítést, a nehéz természettudományos kérdéseknél viszont közel hét százalékpont veszett el.

## A sebességhez segédmodell kell

A másodpercenkénti 102 tokenhez egy második, 131 MB-os modell is szükséges, amely előre megtippeli a következő szavakat. A nagy modell minden tippet ellenőriz, ezért a Fermion szerint a pontosság nem változik. A segédmodell nélkül ugyanaz a MacBook Air 44,4 tokent tud másodpercenként, kikapcsolt grafikus egységgel pedig 17,3-at.

A memóriaigény is alacsony. A Fermion munkamemória-tömörítésével a teljes, 131 072 tokenes kontextus nagyjából 6,3 GB RAM-ban elfér. Ez az eszköz egyelőre csak lefordított programként érhető el, a forráskódját későbbre ígérik.

A régebbi, M1-es és M2-es Maceken is elindul a modell, de a cég szerint ezek lassulnak a legtöbbet.

## Licenc és letöltés

A súlyok a Hugging Face-ről tölthetők le. A szoftver Apple-chipes Maceken fut, illetve olyan linuxos vagy windowsos gépeken, amelyekben Turing generációs vagy újabb Nvidia kártya van legalább 8 GB memóriával.

A licenc nem hagyományos nyílt forráskódú licenc. Kutatásra, oktatásra és magáncélra ingyenes. Az a cég is ingyen használhatja egyszeri regisztráció után, amelynek az éves bevétele és a bevont tőkéje is 1 millió dollár alatt van. A nagyobbaknak kereskedelmi licenc kell.

## Mit jelent ez a vállalkozásodnak

Egy átlagos laptopon futó modellel úgy dolgozhatsz belső dokumentumokkal, hogy nem küldöd el őket egy felhőszolgáltatónak. Internet nélkül is működik, és nem kell kérésenként fizetni. Összefoglaláshoz, szövegek rendezéséhez vagy kódolási segítségnek jó lehet.

Ne a közzétett táblázat alapján dönts. Gyűjts össze 30-50 jellemző feladatot a saját munkádból, futtasd le őket, és vesd össze az eredményt a mostani szolgáltatásoddal. A magyar nyelvet külön is teszteld, mert a közölt mérésekből nem derül ki, mennyire jól ír magyarul. Mielőtt termékbe építed, nézd át a licencet is, mert egy növekvő cég könnyen átlépheti az 1 millió dolláros határt.

Források: [Fermion Research](https://www.fermionresearch.com/research/neutrino-2/), [Notebookcheck](https://www.notebookcheck.net/26B-reasoning-model-squeezed-into-4-8-GB-runs-on-a-fanless-MacBook-Air.1487762.0.html)
