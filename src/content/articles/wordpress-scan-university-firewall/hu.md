---
title: "Egy egyetem tűzfaláról vizsgált át egy támadó több mint 351 000 WordPress-oldalt"
description: "A Censys egy indonéz egyetem OPNsense tűzfaláig követte vissza a támadást. Öt szervezet hat webhelyén találtak hátsó ajtót."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Hálózati switchek patchkábelekkel"
coverCredit: "Fotó: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-hírek, security, wordpress, web]
date: 2026-12-27 07:26
image: /articles/wordpress-scan-university-firewall/share-hu.jpg
---

Egy támadó egy indonéz egyetem tűzfalát használta arra, hogy sebezhető WordPress-oldalakat keressen, derítette ki a Censys biztonsági cég. Az eszközt 2026. december 22-től használta. A listáin több mint 351 000 webhely szerepelt, írta december 25-én a The Hacker News.

Az igazolt kár jóval kisebb. A Censys öt szervezet összesen hat webhelyén talált web shellt, vagyis olyan rejtett oldalt, amellyel egy kívülálló irányíthatja a webhelyet.

## Támaszpont lett a tűzfalból

Az eszközön OPNsense fut, egy ingyenes, FreeBSD-re épülő tűzfalrendszer. Egy tűzfalnak kint kellene tartania a támadókat. Itt viszont ezen volt a támadó munkamappája, ezen voltak a kártevő fájlok, és ide érkeztek a kipróbált oldalak válaszai.

A Censys azért láthatott bele, mert a mappa bárki számára elérhető volt. Összesen 1103 fájl volt benne, köztük 424 Python-szkript, 50 shell-szkript és 15 lefordított keresőprogram.

## A feltöltő űrlapokat keresték

A támadó olyan bővítmények után kutatott, amelyekkel fájlt lehet feltölteni:

- Drag and Drop Multiple File Upload for Contact Form 7: több mint 351 000 oldal
- Forminator: 54 029 oldal
- File Manager: 24 995 oldal

Ha egy bővítmény nem ellenőrzi rendesen a feltöltést, kép vagy dokumentum helyett program is felkerülhet a szerverre. Ebben a támadásban ez az Alfa Team nevű web shell volt. A sikeres betörésekről a támadó Telegramon kapott értesítést.

Az eszközkészlet 14, 2026-ban nyilvánosságra hozott sebezhetőségre hivatkozik, valamint néhány olyan bővítményhibára, amelynek nincs CVE-azonosítója.

Az érintettek között van egy DNS-vizsgálattal foglalkozó cég, egy munkahelyi tanácsadó, egy tudományos ismeretterjesztő projekt és egy szoftvercég két bemutató oldala. A többi célpont közül sok már a javított bővítményt futtatta.

## Egy takarítás nem volt elég

Néhány oldalon óránként lefutó tisztítás törölte a kártevő fájlt, a támadó pedig újra feltöltötte. Másolatokat olyan mappákba is tett, amelyekre a tisztítás nem terjedt ki. Egyetlen gyanús fájl törlése tehát nem bizonyítja, hogy az oldal tiszta.

## AI-ra utaló nyomok, ismeretlen elkövető

Hét keresőprogramban az OpenCode nevű AI-s kódolóeszközre utaló útvonal található. A cikk szerint ez arra enged következtetni, hogy mesterséges intelligencia segített a megírásukban.

Az elkövetőt nem azonosították. A fájlokban szerepel az alireza felhasználónév és egy Iránnak megfelelő időzóna, de mindkettőt könnyű hamisítani.

## Mit jelent ez a vállalkozásodnak

Egy kis cég oldala pusztán azért is felkerülhet egy ilyen listára, mert egy bizonyos bővítményt használ. A keresőprogramnak mindegy, kié az oldal.

- Frissítsd a WordPresst és az összes bővítményt, és töröld, amit nem használsz.
- Nézd meg, kell-e fájlfeltöltés a kapcsolati űrlapodra. Ha nem, kapcsold ki.
- Kérd meg a tárhelyszolgáltatót vagy a fejlesztőt, hogy tiltsa le a PHP-fájlok futtatását a feltöltési mappákban.
- Ha web shellt találsz, állítsd vissza az oldalt tiszta mentésből, cserélj le minden jelszót, és keress ismeretlen rendszergazdai fiókokat.
- A tűzfalat is frissítsd, a kezelőfelületét pedig ne hagyd elérhetően az internet felől.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/attacker-abuses-universitys-firewall-in.html)
