---
title: "38 év után előkerült az 1988-as Morris-féreg eredeti forráskódja"
description: "Sebastian Garcia a 40C3-on mutatta be a leletet, amely az Internet Archive-on is elérhető. A féreg hat változata a szerző saját mentéseiből való."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Munkaasztalok egy hackerkonferencia versenyterében"
coverCredit: "Fotó: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-hírek, security, history]
date: 2026-12-31 07:28
image: /articles/morris-worm-source-code-found/share-hu.jpg
---

Megtalálták és közzétették a Morris-féreg eredeti forráskódját. Ez a program 1988 novemberében az internet nagy részét megbénította. Sebastian Garcia, a Stratosphere Laboratory biztonsági kutatója 2026. december 28-án, a Chaos Communication Congressen (40C3) mutatta be a felfedezést, és blogbejegyzésben is leírta. A fájlok az Internet Archive-on érhetők el.

A nyilvánosság eddig főleg abból a kódból ismerte a férget, amelyet a szakértők 1988-ban a futó programból fejtettek vissza. Garcia szerint a Purdue Egyetem szerverén elérhető visszafejtés cenzúrázott, hiányos, és szándékosan el is rontották.

## Régi szalagok nyomában

Garcia több mint 30 embernek írt, akik részt vettek az 1988-as vizsgálatban. Sokan már elvesztették a saját példányukat. Gene Spafford, a féreg egyik legismertebb elemzője az 1990-es évek végén szalagra mentette a kódot, a szalag azonban nagyjából 15 éve olvashatatlanná vált.

A nyomok végül egy olyan szervezethez vezettek, amely a féreg szerzője, Robert Morris perének anyagait őrizte. A leltárban két mágnesszalag szerepelt. A munkatársak a személyes hozzáférést elutasították, később viszont küldtek egy letöltési linket. Garcia nem nevezi meg a szervezetet.

Ez a lelet megítélésénél lényeges, mert kívülálló nem tudja ellenőrizni a fájlok eredetét. Garcia más bizonyítékokra hivatkozik: a fájlok egymással összhangban vannak, és egyeznek azokkal a memóriamentésekkel, amelyeket a támadás éjszakáján készítettek a Berkeley-n.

## Mit tartalmaz a csomag

A csomagban körülbelül 300 fájl van, köztük programok, levelek és cikkek. A legértékesebb a féreg hat változata Morris saját mentéseiből, 1988. október 15. és november 2. közötti dátummal. A mentések titkosítva voltak, de a titkosítást Dean Krafft, a Cornell munkatársa már 1988 novemberében feltörte.

A változatokból látszik, hogyan fejlődött a féreg. A korai verziók két hálózati szolgáltatáson át terjedtek. A későbbiekbe bekerült a véletlenszerű keresés, a jelszavak találgatása és a sendmail levelezőprogram elleni támadás. A november 2-i utolsó változatban már ki voltak kapcsolva a tesztüzenetek, és a programban lévő szövegeket is elrejtették.

## Kétséges a közismert magyarázat

A megszokott történet egyetlen döntést okol. Ha a féreg már fertőzött gépet talált, hétből egy esetben akkor is újrafertőzte, ezért a gépeket túlterhelték a másolatok.

Garcia egy 60 000 gépes hálózatot szimulált, és más eredményre jutott. A hálózat a hétből egyes szabály nélkül is összeomlott. A leállásra ítélt másolatok ugyanis csak körülbelül 23 perc alatt álltak le, és ennél gyorsabban érkeztek az új fertőzések.

Egy másik régi kérdés nyitva maradt: volt-e segítője Morrisnak. A kódolási stílus elemzése szinte mindenhol egyetlen szerzőre utal. Kivétel egy gyors jelszó-ellenőrző rutin, amelynek furcsa az előtörténete. Garcia szerint a bizonyítékok nem döntik el a kérdést.

## Mit jelent ez a vállalkozásodnak

A féreg módszerei ismerősek. Gyenge jelszavakat talált ki, kihasználta a gépek közötti bizalmat, és ismert gyengeségű szolgáltatásokat támadott. A védekezés 2026-ban is ugyanerre épül: egyedi jelszavakra és kétlépcsős belépésre, elkülönített hálózati részekre és gyors frissítésre.

Az archiválásról is tanulságos a történet. Több szakértő abban a hitben élt, hogy megvan a példánya, amíg meg nem próbálta elolvasni. Próbáld ki a mentéseidet visszaállítással, és a régieket időben másold új adathordozóra.

Forrás: [Stratosphere Laboratory](https://www.stratosphereips.org/blog/2026/12/26/hunting-for-the-worm), [40C3](https://events.ccc.de/congress/2026/hub/en/event/40c3-3056-hunting-for-the-worm-the-recovery-of-the-morris-worm-s-original-source-code-after-38-years/)
