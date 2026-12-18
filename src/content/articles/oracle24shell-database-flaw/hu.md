---
title: "Oracle24Shell: 24 éves adatbázis-hibát javított az Oracle, jelszó nélkül lehetett parancsot futtatni"
description: "Az Oracle XML DB-ben talált CVE-2026-127507 súlyossága 9,8, és a 2002-es Oracle Database 9.2.0.1 óta létezik. A javítás a decemberi frissítésben érkezett."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Zárnyitó szerszámok készlete"
coverCredit: "Fotó: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-hírek, biztonság, adatbázisok, oracle]
date: 2026-12-18 07:48
image: /articles/oracle24shell-database-flaw/share-hu.jpg
---

Az Oracle kijavított egy kritikus, távoli kódfuttatást lehetővé tevő hibát az Oracle Database-ben, amely 24 évig rejtőzött a kódban. A CVE-2026-127507 azonosítójú sebezhetőséget a felfedező Xint kutatói Oracle24Shellnek nevezték el. CVSS-pontszáma 9,8, és a kihasználásához nincs szükség adatbázis-felhasználónévre vagy jelszóra. A javítás az Oracle 2026. decemberi Critical Security Patch Update csomagjában jelent meg ezen a héten, írja a The Register és a BleepingComputer.

## Hol van a hiba

A hiba az Oracle XML DB (XDB) komponensben van, amely az XML-adatokat és a HTTP-n, illetve WebDAV-on keresztüli webes hozzáférést kezeli. A BleepingComputer szerint egy hibás formátumú HTTP Authorization fejléc a rossz feldolgozás miatt egész szám alulcsordulást okoz, ami a lefoglalt memórián kívüli íráshoz vezet. Mivel ez a kérés hitelesítése közben történik, a támadó még a jelszóellenőrzés előtt képes memóriát felülírni.

Az Xint a kódot az Oracle Database 2002-ben megjelent 9.2.0.1-es kiadásáig vezette vissza, és még az Oracle Database Free 23.26.3-ban is megtalálta. A név erre a 24 évre utal. A kutatók a The Registernek elmondták, hogy az XDB viszonylag elhanyagolt komponens, az Oracle Database biztonsági kutatása jellemzően az alapfunkciókra összpontosított.

## Hogyan lehet kihasználni

Az Xint szerint a támadónak hálózati hozzáférés kell az adatbázis listeneréhez és ismernie kell az XDB szolgáltatás nevét, érvényes fiók viszont nem. A BleepingComputer hozzáteszi, hogy alapbeállítás mellett a komponens a 8080-as vagy az 1521-es TCP-porton érhető el, az Oracle Database Free pedig kiszámítható alapértelmezett szolgáltatásnevet használ. Taisic Yun, az Xint kutatója tetszőleges operációsrendszer-parancsot futtatott "oracle" felhasználóként egy alapbeállítású Oracle Database Free 23.26.3 telepítésen, x86-64-es Linuxon. Ez a fiók nem root, de olvashatja és módosíthatja az adatbázisfájlokat.

Az Oracle "easily exploitable", vagyis könnyen kihasználható hibának minősíti, amely az XML Database átvételéhez vezethet. A beszámolók idején nem keringett működő nyilvános támadókód, és az Xint bemutatója csak a legújabb kiadási ágat érintette.

## Érintett és javított verziók

Az érintett, támogatott kiadások: 19.3-tól 19.32-ig, 21.3-tól 21.24-ig és 23.4.0-tól 23.26.3-ig. A javított verziók a 19.33 és a 23.26.4, a 21.x ághoz pedig decemberi javítócsomag érhető el. A régi, már nem támogatott kiadások is aggályosak a kód kora miatt, de az Oracle ezeket nem teszteli rendszeresen, és frissítést javasol.

A hibát október 28-án jelentették az Oracle-nek a Zero Day Initiative programon keresztül. A javítást tartalmazó decemberi csomag összesen 305 új biztonsági javítást hozott az Oracle termékeihez.

## Reakciók

Az NHS England valószínűnek tartja a jövőbeli kihasználást, és 72 órán belüli frissítésre szólította fel az érintett szervezeteket. Az Xint arra figyelmeztet, hogy a mesterséges intelligenciára épülő támadás és védekezés fejlődésével, különösen a nyílt súlyú modellek miatt, a következő három-hat hónapban szaporodhatnak az elhanyagolt kiegészítő funkciók elleni támadások. A The Register megkereste az Oracle-t, válasz a cikkben nem szerepelt.

## Mit jelent ez a vállalkozásodnak

- Érdemes összeírni minden Oracle Database példányt, a teszt- és elfelejtett szervereket is, és összevetni a verziókat a javított kiadásokkal.
- A 19.x ágat 19.33-ra, a 23.x ágat 23.26.4-re kell frissíteni, a 21.x-en pedig telepíteni a decemberi csomagot.
- Ha a frissítés várat magára, az 1521-es portot csak megbízható kliensek érjék el, a nem használt XDB HTTP-hozzáférést pedig kapcsold ki vagy tiltsd le. Az Oracle szerint a hálózati korlátozás egyes alkalmazásokat megzavarhat, ezért előbb tesztelj.
- A még éles üzemben futó, nem támogatott kiadásokhoz migrációs terv kell, mert ezek nem kapnak javítást.

Forrás: [The Register](https://www.theregister.com/security/2026/12/17/oracle-squashes-critical-database-bug-thats-been-lurking-since-2002/5317373), [BleepingComputer](https://www.bleepingcomputer.com/news/security/24-year-old-oracle24shell-database-flaw-lets-remote-hackers-run-commands/)
