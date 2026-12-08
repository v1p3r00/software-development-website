---
title: "Ütemtervet adott ki a NIST a kvantumszámítógéppel törhető titkosítás kivezetésére"
description: "A NIST IR 8547 jelentés egyes érzékeny szövetségi rendszereknél korábbi határidőket szab."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Csapatok egy capture-the-flag hackerversenyen a DEF CON-on"
coverCredit: "Fotó: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-hírek, biztonság, közszféra]
date: 2026-10-28 07:45
---

Az amerikai Nemzeti Szabványügyi és Technológiai Intézet (NIST) ütemtervet tett közzé a kvantumbiztos titkosításra való átálláshoz. A NIST IR 8547 jelzésű, Transition to Post-Quantum Cryptography Standards című dokumentum leírja, mely nyilvános kulcsú módszereket vonnak ki, és mikor. A Help Net Security 2026. október 28-án számolt be róla.

## Miért kell átállni

Az interneten ma használt titkosítás nagy része nyilvános kulcsú módszerekre épül, például az RSA-ra és az elliptikus görbés kriptográfiára. Egy elég nagy kvantumszámítógép ezeket feltörhetné. Ilyen gép még nincs, de a támadók már most eltárolhatják a titkosított forgalmat, hogy később visszafejtsék. A NIST 2024 augusztusában adta ki első kvantumbiztos titkosítási szabványait, az új ütemterv azt írja le, hogyan lehet a mai algoritmusokról ezekre átállni.

## A fő dátumok

A NIST 2030 után elavultnak nyilvánítja, 2035 után pedig tiltja a kvantumszámítógéppel feltörhető nyilvános kulcsú titkosítást. Az elavult módszerek 2030 után is használhatók, de az adatok tulajdonosának felelősségére. Az ütemterv szerint a korábbi kriptográfiai átállások 10-20 évig tartottak, ezért a NIST azt szeretné, hogy a munka most kezdődjön.

Az amerikai szövetségi hivatalokra ezen felül más határidők is vonatkoznak:

- a 10. nemzetbiztonsági memorandum 2035-öt tűzi ki a szövetségi átállás befejezésére
- a 14412-es elnöki rendelet és az OMB M-26-15-ös memoranduma szerint a kiemelt rendszereknek 2030. december 31-ig kvantumbiztos kulcscserét, 2031. december 31-ig kvantumbiztos digitális aláírást kell használniuk
- a hivataloknak 2030. január 2-ig támogatniuk kell a TLS 1.3-at

## Mit tegyenek a szervezetek

Az ütemterv arra kéri a szervezeteket, hogy derítsék fel, hol használnak titkosítást, tervezzék meg a változtatásokat, és kezdjék el bevezetni a kvantumbiztos algoritmusokat támogató termékeket. Elsőként azokkal a rendszerekkel kell foglalkozni, amelyek hosszú ideig bizalmasan kezelendő adatokat védenek. Az új algoritmusokat nem támogató rendszereket cserére vagy leállításra kell ütemezni. A NIST Nemzeti Kiberbiztonsági Kiválósági Központja gyakorlati átállási útmutatókon dolgozik.

Dustin Moody, a NIST matematikusa, aki a kvantumbiztos szabványosítási projektet vezeti, úgy fogalmazott, hogy a dokumentum leírja, hogyan vezetik ki a ma használt titkosítási algoritmusok egy részét. Hozzátette, hogy nincs olyan stratégia, amely minden felhasználási esetre illik.

## Mit jelent ez

A NIST dátumai a kormányzaton kívüli cégekre nézve nem kötelezőek, de az amerikai kormány beszállítói és sok szabványügyi testület követi őket. A teljes dokumentum a [NIST oldalán](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf) érhető el.

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/10/28/nist-post-quantum-cryptography-migration-roadmap/), 2026. október 28.
