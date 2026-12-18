---
title: "Az amerikai igazságügyi minisztérium megerősítette: feltörték egy kivezetés alatt álló vészriasztó rendszerét"
description: "Egy leállítás előtt álló DOJ-rendszerből másoltak le fájlokat. A kutatók szerint a támadás a NemesIIS hibát és MI-eszközöket használó hullám része."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "Térfigyelő kamerák egy tető szélén"
coverCredit: "Fotó: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-hírek, biztonság, kormányzat, mesterséges-intelligencia]
date: 2026-12-18 07:47
image: /articles/doj-emergency-alert-system-breach/share-hu.jpg
---

Az Egyesült Államok igazságügyi minisztériuma (DOJ) megerősítette, hogy támadók behatoltak egyik vészhelyzeti értesítő rendszerébe, egy régi platformba, amelyet éppen kivezettek. A The Register december 17-i beszámolója szerint a rendszerből december 10-én másoltak le fájlokat. Az incidens egy olyan támadási hullám idején történt, amely a NemesIIS nevű kritikus webszerver-hibát használja ki, és a kutatók szerint a támadók mesterséges intelligenciát is bevetettek.

## Mit mondott a minisztérium

A DOJ december 16-án a Politicónak adott nyilatkozatában azt írta: "The incident that occurred impacted a legacy system that was being decommissioned", vagyis az incidens egy kivezetés alatt álló régi rendszert érintett. Hozzátették, hogy a rendszert lekapcsolták, az ügyet vizsgálják, és jelenleg nincs jelentős szolgáltatáskiesés.

A minisztérium nem erősítette meg, hogy loptak-e adatot, és ha igen, mit, illetve hogy szerepet játszott-e a mesterséges intelligencia. A behatolásról elsőként beszámoló Forbesnak egy forrás azt mondta, hogy szövetségi bűnüldözési alkalmazottak adatait vitték el. A beszámolók szerint a lemásolt fájlok között olyan adatbázisok voltak, amelyek kormányzati dolgozók telefonszámait és szöveges üzeneteit tartalmazhatják.

## Hogyan derült ki

Az izraeli Gambit Security azután bukkant a behatolásra, hogy a támadók saját naplói nyilvánosan elérhetők maradtak az interneten. A Gambit szerint a naplók egy Artex nevű támadói biztonsági keretrendszert futtató szerveren voltak, amely több MI-modellt használ. A cég szerint a támadók MI-vel elemezték a DOJ rendszereinek gyenge pontjait, és további célpontokat kerestek vele.

A Microsoft a Forbesnak azt mondta, látta, hogy támadók nyilvánosan elérhető, ügynökalapú MI-eszközökkel, például az Artexszel, tömegesen keresik a frissítetlen rendszereket. A cég szóvivője szerint a technikák nem újak, de az ügynökalapú támadóeszközök felgyorsítják a felderítést, a kihasználást és a behatolás utáni tevékenységet.

## A NemesIIS hullám

A CVE-2026-142748 azonosítójú NemesIIS kritikus sebezhetőség a Microsoft IIS webszerverén futó klasszikus ASP.NET alkalmazásokban. A Microsoft a múlt héten adott ki javítást, a támadók azonban a nyilvánosságra hozatal után órákon belül tömegesen kezdték kihasználni. Az amerikai kiberbiztonsági ügynökség, a CISA a szövetségi polgári ügynökségeknek múlt szombatig adott határidőt a frissítésre.

Mások is beszálltak. A Palo Alto Networks Unit 42 csapata azt látta, hogy támadók a hibán keresztül Sorry zsarolóvírust telepítettek, a titkosítás pedig másodperceken belül elindult. A brit Infrawatch a múlt héten azt közölte, hogy kínaiul beszélő hackerek a hibával legalább hét szövetségi ügynökség weboldalát törték fel. Több tucat állami és önkormányzati szervezetet, valamint több szövetségi bíróságot is célba vettek. Nem tudni, hogy a DOJ elleni támadás ugyanettől a csoporttól ered-e.

## Mi következik

A DOJ vizsgálata folyik, a minisztérium nem közölte, mikor oszt meg eredményeket, és hogy egyenként értesíti-e az érintett dolgozókat. A NemesIIS elleni Microsoft-javítás elérhető, a CISA határideje a szövetségi polgári ügynökségek számára pedig már lejárt.

## Mit jelent ez a vállalkozásodnak

- A kivezetés alatt álló rendszerek is a támadási felület részei. Amíg egy szerver a hálózaton van, frissíteni és figyelni kell, egészen a lekapcsolás napjáig.
- Aki klasszikus ASP.NET alkalmazást futtat IIS-en, ellenőrizze, hogy telepítve van-e a CVE-2026-142748 elleni Microsoft-javítás, és nézze át a naplókat korábbi kihasználás nyomai után.
- A kihasználás ma már órákkal a nyilvánosságra hozatal után megkezdődik, automatizált és MI-támogatott eszközökkel. Internetre néző rendszereknél a hetekben mért frissítési ablak már nem tartható.
- A riasztórendszerekben csak a feltétlenül szükséges kapcsolati adatokat érdemes tárolni, mert ezek az adatbázisok vonzó célpontok.

Forrás: [The Register](https://www.theregister.com/security/2026/12/17/us-justice-department-caught-up-in-ai-powered-nemesiis-hacking-spree/5317290)
