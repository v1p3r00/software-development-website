---
title: "Újraírta a biztonsági hibák bejelentésének szabályait a Linux kernel"
description: "Linus Torvalds beolvasztotta Willy Tarreau módosítását, amely azt is rögzíti, hogyan kezelik nyilvánosan az AI által talált hibák javítását."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Önkéntes számítógépet javít egy Linux-napi rendezvényen"
coverCredit: "Fotó: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-hírek, linux, biztonság, kernel]
date: 2026-11-30 13:15
---

A Linux kernel átírta a biztonsági hibák bejelentéséről szóló útmutatóját, új szabályokkal arra, hogyan kell kezelni az MI-eszközökkel talált hibákat. A frissítést Willy Tarreau készítette, Linus Torvalds pedig a Linux 7.4-rc5 előtt olvasztotta be. A változásokról Anamarija Pogorelec írt a Help Net Securityn 2026. november 30-án.

## Miért kellett átírni

Tarreau szerint a korábbi változatok miatt egyes témák kissé következetlenül szerepeltek a dokumentum különböző helyein. Az átdolgozott security-bugs.rst most egy helyen foglalja össze, hová kell küldeni a bejelentéseket, mikor kell utánuk érdeklődni, és hogyan kezelik az MI-vel talált hibákat.

## Mi számít biztonsági hibának

A privát biztonsági lista a sürgős, könnyen kihasználható hibákra való, amelyek egy helyesen beállított éles rendszeren nem szándékolt képességeket adnak a támadóknak, és sok felhasználót veszélyeztetnek. A határesetek továbbra is jelenthetők privátban, mert a csapat inkább megvizsgál egy határesetet, mint hogy elszalasszon egy valódi sérülékenységet. Az egy évnél régebben nem módosított, egyetlen karbantartó által gondozott fájlok hibáihoz nem kell privát bejelentés.

## MI-vel talált hibák

A legnagyobb változás az MI-eszközökkel talált hibákat érinti. Az útmutató szerint ezek rendszeresen egyszerre bukkannak fel több kutatónál, gyakran ugyanazon a napon. Titokban tartásuk senkit sem védene, ezért a javítások és leírások a szokásos nyilvános patch folyamaton mennek át, a kihasználás részletei nélkül. A bejelentés és a reprodukáló kód privátban kerül a karbantartókhoz, a nyilvános patchre hivatkozva. Aki ezt a folyamatot követi, azt az útmutató szerint soha nem fogják ezért hibáztatni.

Az MI-támogatással készült bejelentéseket szigorúbban vizsgálják. Ha nem lehet működő reprodukciót készíteni, az útmutató szerint a bejelentés érvényességét komolyan meg kell kérdőjelezni.

## Mit kell tartalmaznia a bejelentésnek

A bejelentésnek pontos verziószámmal vagy commit azonosítóval kell megneveznie az érintett verziókat, és tartalmaznia kell a reprodukálás módját és a hiba kiváltóját. A legújabb mainline megjelölés önmagában nem elég. A bejelentések a felelős karbantartókhoz mennek. A biztonsági csapatot első bejelentésnél, átdolgozott változatoknál, vagy ha legfeljebb két karbantartó kapja meg, másolatban értesíteni kell, nyilvános levelezőlistákon viszont soha.

A bejelentés csak egyszerű szöveges e-mail lehet. Archívumokat, binárisokat és PDF-eket nem fogadnak el. Az első alkalommal bejelentők küldjenek egy bejelentést, és várják meg a formátum megerősítését. A megválaszolatlan bejelentés egy hét után újraküldhető a biztonsági csapat bemásolásával, a hét napig megválaszolatlan kérések pedig valószínűleg elvesznek. Megerősített hiba esetén a bejelentő CVE azonosítót kérhet a kernel CVE csapatától, ez azonban nem kötelező.

A változások azt tükrözik, mennyire megnövelték az MI-eszközök a kernel hibajelentések számát, és hogyan próbálják a karbantartók kezelhetővé tenni ezt az áradatot.

Erről írt még a [kernel.org](https://git.kernel.org/pub/scm/linux/kernel/git/torvalds/linux.git/tree/Documentation/process/security-bugs.rst?id=a30be8b2de97d6430a91246d7d72e36a3696c2fd).

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/11/30/linux-kernels-security-bug-reporting-guide/), 2026. november 30.
