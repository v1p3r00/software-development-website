---
title: "Titanium néven külön kiberbiztonsági MI-modellt indított a Google"
description: "A Google első, kizárólag kiberbiztonságra épített csúcsmodelljét csak ellenőrzött partnerek kapják meg. A tesztelők 48 óra alatt több mint 100 nulladik napi hibát találtak."
cover: "/images/library/lib-co-google-hq/cover.webp"
coverAlt: "A Google központja a kaliforniai Mountain View-ban"
coverCredit: "Fotó: Asoundd / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Googleplex_HQ_(cropped).jpg"
tags: [it-hírek, mesterséges intelligencia, MI-biztonság]
date: 2026-12-17 07:49
image: /articles/google-gemini-titanium-cyber-model/share-hu.jpg
---

A Google szerdán, december 16-án bemutatta a Titaniumot, az első olyan csúcskategóriás MI-modelljét, amelyet kifejezetten kiberbiztonsági munkára fejlesztett. A Gemini Titanium néven is emlegetett modell nem kerül be a hétköznapi Gemini alkalmazásba. A Google csak szűk, ellenőrzött partnerkörnek adja oda: kritikus infrastruktúrát üzemeltető cégeknek, szövetséges kormányoknak, valamint engedéllyel dolgozó red team és biztonsági kutatócégeknek.

A Google szerint a Titanium „state-of-the-art”, vagyis a legfejlettebb a maga területén, és több benchmarkon is megelőzi az OpenAI (GPT Astra) és az Anthropic (Claude Fable) kibermodelljeit. A cég blogbejegyzése szerint ahogy a támadók elkezdik ügynökökkel automatizálni a kibertámadásokat, a hagyományos védekezés már nem elég.

## Mire készült a modell

A TechCrunch beszámolója szerint a Titanium hét területet fed le: sérülékenységek felderítése, kihasználása, behatolásteszt, hibajavítás, kártevők visszafejtése, biztonsági műveletek támogatása és MI-rendszerek red team tesztelése.

A 9to5Google összegyűjtötte a Google által közölt eredményeket:

- sérülékenységkeresés: 92,2% a SEC-bench Pro teszten
- validálás: 63,5% az ExploitBench PLUS teszten
- javítás: 76,9% a CWE-Bench v2 teszten
- kártevő-visszafejtés: 99,2% az SRE-Bench teszten

A Google hatékonysági javulásról is beszámolt: 16%-kal kevesebb token és 40%-kal kevesebb eszközhívás. A Chrome és más belső csapatok már dolgoznak vele. A cég azt állítja, hogy a Titanium ötször annyi igazolt sérülékenységet talált, mint a hasonló kategóriájú versenytársak, köztük 140 korábban ismeretlen hibát a Chromiumban. A javítások minőségében a tesztelt esetek több mint 97%-ában jobb volt más vezető modelleknél.

## Száz nulladik napi hiba két nap alatt

A bemutató előtt öt külső kiberbiztonsági kutató és kutatócsoport 48 órán át tesztelte a modellt. A Google szerint ezalatt több mint 100 nulladik napi sérülékenységet találtak az internet kritikus rendszereiben. Minden hibát felelős közzététellel jelentettek. A csoportok nevét a Google nem közölte.

A Titanium a Gemini 4 Carbon után érkezik, amelyet a Google október végén adott ki. Az erősebb kiberképességekkel rendelkezett, de általános modell volt, nem célzott biztonsági eszköz.

## Hozzáférés a Fairwind Beaconon keresztül

A modellt a Google [Fairwind programján](https://deepmind.google/fairwind-program/) keresztül lehet elérni. Ebben a programban megbízható partnerek használhatják a cég MI-alapú biztonsági eszközeit. A Google most egy szigorúbb új szintet is létrehozott Fairwind Beacon néven. Ez a kritikus infrastruktúra védelmére és speciális biztonsági tesztelésre szolgál, és csak kiválasztott kormányzati szervek, red team csapatok és infrastruktúra-üzemeltetők kaphatnak hozzáférést. Árat és szélesebb elérhetőségi dátumot a Google nem közölt.

A bejelentés idején a biztonsági hatóságok egyre többet figyelmeztetnek az MI-vel segített támadásokra. Az olyan eszközök, amelyek géppel mérhető sebességgel találnak és használnak ki hibákat, a védőknek is segítenek, de rossz kezekben veszélyesek. Ezért tartja a Google, az OpenAI és az Anthropic is ellenőrzési programok mögött a legerősebb kibermodelljét.

## Mit jelent ez a vállalkozásodnak

- A legtöbb cég a közeljövőben nem fér hozzá közvetlenül a Titaniumhoz. A hatása a beszállítóidon keresztül ér el: a böngészők, operációs rendszerek és biztonsági termékek gyártói ilyen modellekkel gyorsabban találják és javítják a hibákat.
- Több és gyakoribb frissítésre számíts. Ha az MI két nap alatt száz nulladik napi hibát talál, a gyártók is több javítást adnak ki. A gyors, rutinszerű frissítési folyamat fontosabb, mint valaha.
- A támadók is használnak MI-ügynököket. Nézd meg, hogy a monitorozásod és az incidenskezelésed lépést tud-e tartani a gyorsabb, automatizált támadásokkal.
- Ha kritikus infrastruktúrát üzemeltetsz, érdemes utánanézni, jogosult lehet-e a szervezeted a Fairwind Beaconhöz hasonló programokra.

Forrás: [TechCrunch](https://techcrunch.com/2026/12/16/google-launches-titanium-its-first-dedicated-frontier-cyber-model/), [9to5Google](https://9to5google.com/2026/12/16/gemini-titanium/)
