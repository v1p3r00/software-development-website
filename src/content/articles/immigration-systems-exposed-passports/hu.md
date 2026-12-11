---
title: "Egy kutató szerint hat ország bevándorlási rendszere tett ki útlevél- és vízumadatokat milliókról"
description: "Eaton Zveare Nigéria, Etiópia, Fidzsi-szigetek, Ghána, Srí Lanka és Zambia bevándorlási portáljain talált hibákat, amelyek útlevelekhez és vízumokhoz adtak hozzáférést."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Munkaasztalok egy hackerkonferencia versenyterében"
coverCredit: "Fotó: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-hírek, biztonság]
date: 2026-12-11 07:40
image: /articles/immigration-systems-exposed-passports/share-hu.jpg
---

Legalább hat ország kormányzati bevándorlási rendszere tette hozzáférhetővé emberek millióinak útlevél-, vízum- és utazási adatait, jelentette be Eaton Zveare biztonsági kutató csütörtökön, december 10-én a londoni Black Hat Europe 2026 konferencián. Az érintett országok: Nigéria, Etiópia, a Fidzsi-szigetek, Ghána, Srí Lanka és Zambia. Zveare szerint a sebezhetőségeket mostanra mind kijavították, miután hónapokon át egyeztetett a kormányokkal és a rendszereket fejlesztő cégekkel.

A hibák messze túlmentek az adatok puszta olvasásán. A TechCrunch szerint, amely a Wireddel párhuzamosan számolt be a felfedezésről, a hibákon keresztül el lehetett érni a vízumok jóváhagyására és elutasítására szolgáló funkciókat, a kérelmek átvilágítási rendszereit és a figyelőlistákat is. Zveare úgy fogalmazott, hogy a hibák révén "több ország határai felett" szerzett irányítást (control over the borders of multiple countries). Az előadás címe ez volt: "God Mode at the Border: Compromising Global Passport, Visa and Immigration Systems".

## Hogyan bukkant a rendszerekre

A kutatás nagyjából egy éve kezdődött, amikor Zveare egy "admin panel" kifejezésre indított Bing-kereséssel megtalálta a nigériai bevándorlási rendszer adminisztrációs felületét, írta a Dark Reading az előadás előzeteséről szóló cikkében. Ezután más országokban is hasonló rendszerek után kutatott.

A hibák nem a szerverekben, hanem a bevándorlási bejelentkezőoldalak webes kódjában voltak. Bárki felhasználhatta őket, hogy érvényes fiók nélkül jusson be a háttérrendszerekbe. A Dark Reading szerint objektum- és funkciószintű jogosultságkezelési hibákról, hiányzó hitelesítésről és hibás hozzáférés-szabályozásról volt szó, és néhány esetben a hitelesítési tokenek teljesen hiányoztak. Zveare Nigériában nagyjából egy tucat sebezhetőséget talált, a többi országban egyenként többet. Az egyik rendszerbe hackerek már korábban betörtek, és a háttérrendszer egy részét át is írták.

## Kik szerepeltek az adatokban

A kiszivárgott rekordok között az utazók útlevelei és személyes adatai, valamint vízumkérelmek voltak, köztük az országok külföldi nagykövetségeire beadott kérelmek is. Nigéria nagykövetségei több tízezer, az Egyesült Államokban és Kanadában beadott kérelmet dolgoztak fel. Egyes országok adatai európai kérelmezőket is tartalmaztak, akiknek adatait szigorú adatvédelmi szabályok védik. A Dark Reading szerint az adatok biometrikus információkat, például ujjlenyomatokat is tartalmazhattak.

Zveare szerint az adatokban hírességek, cégvezetők, diplomaták, a brit és a dán királyi család tagjai, állam- és kormányfők, valamint nemzetbiztonsági tanácsadók is szerepeltek. Az OpenAI vezérigazgatója, Sam Altman, aki 2023-ban Nigériába látogatott, szintén megtalálható az adatokban, kitakart útlevele Zveare blogbejegyzésében látható. Az OpenAI a Wirednek azt mondta, hogy Altman azóta új útlevelet kapott. Zveare azt is elmondta, hogy a zambiai bevándorlási rendszer 1200 észak-koreai állampolgár adatait kezelte, a TechCrunch pedig saját bevallása szerint látott észak-koreai cégvezetők, diplomaták és házastársaik vízumkérelmeit.

## Lassú válaszok és alvállalkozók

A javítás időbe telt. Sok nemzeti számítógépes vészhelyzet-elhárító csoport (CERT) egyáltalán nem reagált. "Sajnos sokan közülük nem válaszoltak" (Unfortunately, a lot of them did not respond), mondta Zveare a Dark Readingnek. Ilyenkor a kutató közvetlenül a rendszereket fejlesztő cégeket kereste meg. A válaszidő néhány naptól több mint hat hónapig terjedt. A nigériai csapatot kifejezetten dicsérte a gyors és alapos javításért.

A rendszerek nagy részét külső alvállalkozók építették, a TechCrunch pedig arról írt, hogy a kitettség egy újonnan, nagyrészt MI-eszközökkel ("vibe coding" módszerrel) készült weboldal üzembe állítása után jelent meg. "Rendesen át kell világítani ezeket az alvállalkozókat" (You have to properly vet these contractors), mondta Zveare a Dark Readingnek. A TechCrunchnak pedig azt: "elég egyetlen új, vibe-kódolt rendszer, és máris itt egy újabb katasztrófa" (All it takes is one new vibe-coded system to cause a new disaster). Hozzátette, hogy a mesterséges intelligencia sokkal könnyebbé teszi a támadóknak az ilyen egyszerű hibák kihasználását, különösen azokét, amelyekkel meg lehet kerülni a bejelentkezést.

A beszámolókban egyik kormány reakciója sem szerepelt.

## Mit jelent ez a vállalkozásodnak

Ezek nem kifinomult támadások voltak, hanem alapvető hozzáférés-kezelési hibák nyilvános webes felületeken, amelyeket külső cégek építettek. Ha a céged kiszervezi webportálok, különösen adminfelületek fejlesztését, az átvételi folyamat része legyen a jogosultságkezelés és a hitelesítés biztonsági tesztelése. Ellenőrizd, hogy az adminfelületeket ne indexeljék a keresők, és legyen működő csatornád, amelyen a kutatók jelezhetik a hibákat. Az MI által generált kód gyorsítja a fejlesztést, de ugyanúgy át kell nézni, mint bármely más kódot.

Forrás: [TechCrunch](https://techcrunch.com/2026/12/10/government-immigration-systems-around-the-world-exposed-millions-of-peoples-passports-and-travel-data/), [Dark Reading](https://darkreading.com/vulnerabilities-threats/god-mode-flaws-wreak-border-control-havoc)
