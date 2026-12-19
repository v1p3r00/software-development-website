---
title: "Egy kamu állásinterjúval kezdődött a 1Password novemberi incidense, a cég kivezeti a céges linuxos gépeit"
description: "Egy fejlesztő saját gépén futtatott egy fertőzött kódolási feladatot. A támadó átjutott a céges Linuxra, GitHub tokent lopott és kódot juttatott élesbe."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Lakat és lánc egy régi ajtón"
coverCredit: "Fotó: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-hírek, biztonság, 1password, linux]
date: 2026-12-19 07:47
image: /articles/1password-breach-fake-job-interview/share-hu.jpg
---

A 1Password jelszókezelő fejlesztője 2026. december 17-én közölte, hogy a novemberben bejelentett adatlopás egy hamis állásinterjúval kezdődött. A cég okelemzése leírja, hogyan futtatott egy fejlesztő a saját számítógépén egy rosszindulatú „élő kódolási feladatot", hogyan jutott át onnan a támadó a fejlesztő céges linuxos gépére, és hogyan juttatott éles környezetbe kódot egy ellopott GitHub tokennel. A tanulság nyomán a 1Password kivezeti a Linuxot futtató számítógépeket a belső eszközparkjából.

## Egy „toborzó" a LinkedInen

A BleepingComputer által összefoglalt jelentés szerint november elején egy „toborzó" kereste meg a LinkedInen a 1Password egyik fejlesztőjét egy nagy európai fintech cég backend pozíciójával. November 14-én a fejlesztő a kódolási teszthez letöltött egy repót a saját számítógépére. Ebben volt a támadó kódja.

A támadó ezután a személyes gépről a fejlesztő céges linuxos eszközére már nyitott SSH-kapcsolatot használta ki. A cég megfogalmazása szerint ezen a munkagépen „csak részben volt telepítve a biztonsági eszközkészlet". Innen szerezte meg a támadó a fejlesztő GitHub CLI OAuth tokenjét, amely a 1Password belső GitHub szervezetéhez adott hozzáférést.

## A tokentől az éles rendszerig

A tokennel a támadó privát repókat klónozott, CI/CD titkokat és GitHub App privát kulcsokat lopott. A The Hacker News szerint három GitHub App privát kulcs a CI naplókban volt látható, és a támadó megpróbálta használni őket. A cég szerint éles kódaláíró vagy kiadási kulcsok nem kerültek ki.

A támadó ezután egy új taget töltött fel, amely a hibásan beállított tag-védelmi szabályok miatt jóváhagyás nélkül átment, a pipeline pedig élesbe telepítette. A rosszindulatú kód adatbázis-exportot adott a rendszerhez, módosított egy API-útvonalat, eltávolított lépéseket, például a teszteket a kiadási folyamatból, és az adatbázis sorait fájlként írta az ügyfelek csatolmányait tároló tárolóba. A támadó egy olyan útvonalat is átvett, amely a szolgáltatás CDN-kulcsával aláírt, 24 órás letöltési linkeket adott ki, így a fájlokat közvetlen adatbázis- vagy tárhely-hozzáférés nélkül tudta letölteni.

## Mi került ki

Az ellopott adatok az amerikai környezet (1Password.com) `users` és `file_references` táblájából származnak. Ezek között vannak ügyfélnevek és e-mail-címek, fiók- és felhasználói azonosítók, SRP protokollparaméterek és nyilvános kulcsok, meghívó-, provisioning- és fiók-helyreállító tokenek, valamint belső fiók-metaadatok. A fájlhivatkozás-sorok elem- és széfazonosítókat kapcsolnak össze, de fájlneveket vagy tartalmat nem tartalmaznak. A kanadai és az európai környezet külön infrastruktúrán fut, ezeket nem érintette a támadás.

„Arra jutottunk, hogy a titkosított széfeket nem vitték el" - áll a jelentésben. A 1Password azt sem találta jelét, hogy az ellopott adatokkal fiókokat vettek volna át. Azt nem közölte, hány ügyfelet érint az ügy. Az érintettek értesítését december 1-jén fejezte be.

## Ki állhat mögötte

A 1Password nem nevezte meg a támadót. A The Register megjegyzi, hogy a hamis állásinterjú észak-koreai hackerekhez köthető módszer, de hangsúlyozza, hogy ez nem azonosítás. A cég szerint a támadó gyorsasága, a részletes commit-üzenetek és az OpenCode MI-kódolóeszközhöz köthető user agentek alapján a mesterséges intelligencia használata „valószínű, de nem bizonyított". A CrowdStrike függetlenül ellenőrzi a megállapításokat és a javításokat.

## A javítások

A 1Password visszaállította a szolgáltatást, felfüggesztette a kompromittált telepítőeszközt, letiltotta a fiókot, visszavonta a tokent és lecserélte a belső hitelesítő adatokat. Kiadási taget mostantól csak jóváhagyott automatizmus hozhat létre, minden változtatáshoz pull request jóváhagyás kell, a publikálási hitelesítő adatokat pedig feladatonként adják ki, egyetlen repóhoz kötve. A fiókellenőrző és -helyreállító kódok novemberben hat számjegyről tíz alfanumerikus karakterre változtak.

Az eszközökről a cég azt írja, hogy kivezeti a linuxos számítógépeket a belső eszközparkjából. Addig a Linuxot futtató gépeknek a teljes biztonsági eszközkészletet futtatniuk kell, ha érzékeny erőforrásokhoz akarnak hozzáférni, a céges eszközökre irányuló bejövő távoli kapcsolatokat pedig, amelyeket a szabályzat eddig is tiltott, most technikailag is blokkolják.

## Mit jelent ez a vállalkozásodnak

A támadási lánc hétköznapi elemekből állt: egy személyes eszköz, egy fejlesztő állandó hozzáféréssel, egy hosszú élettartamú token és be nem tartatott kiadási szabályok. A cégeknek érdemes ellenőrizni, hogy a személyes gépekről elérhetők-e SSH-n a munkagépek, hogy a fejlesztői tokenek szűk jogosultságúak és rövid életűek-e, és hogy a tag-védelem és a kötelező kódellenőrzés valóban megállítja-e a kiadást. A biztonsági csapatoknak a fejlesztőket is figyelmeztetniük kell, hogy az ismeretlen toborzóktól érkező „otthoni feladatok" ismert támadási útvonalat jelentenek. A 1Password ügyfelei gyanakodjanak minden olyan e-mailre, amely jelszócserét vagy fiókellenőrzést kér, és csak az alkalmazáson vagy a weboldalon keresztül lépjenek be.

Forrás: [BleepingComputer](https://www.bleepingcomputer.com/news/security/1password-links-november-security-breach-to-fake-job-interview/), [The Register](https://www.theregister.com/security/2026/12/18/1password-to-ditch-corporate-linux-devices-after-bogus-job-interview-led-to-breach/5317662), [The Hacker News](https://thehackernews.com/2026/12/1password-hack-began-with-fake-job.html)
