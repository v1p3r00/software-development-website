---
title: "26 éves glibc-hiba miatt élhetnek vissza a helyi felhasználók a setuid programokkal, az Ubuntu és a Debian már javított"
description: "A GNU C Library CVE-2026-136270 jelű hibája a 2.2-től a 2.44-es verzióig érintett, és jogosultságszerzéshez vezethet. Az Ubuntu és a Debian kiadta a javítást."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, biztonság, linux]
date: 2026-12-10 07:39
---

A GNU C Library (glibc), vagyis a legtöbb Linux-disztribúció alapvető C-könyvtára olyan sebezhetőséget tartalmaz, amelyen keresztül egy helyi felhasználó setuid programok segítségével magasabb jogosultságot szerezhet. A CVE-2026-136270 jelű, a CVSS skálán 7,8 pontra értékelt hibát 2026. december 8-án hozták nyilvánosságra. A glibc 2.2-es és 2.44-es verziója közötti összes kiadást érinti, a hiba tehát egy 2000. november 10-i kiadásig nyúlik vissza. Az Ubuntu és a Debian ugyanazon a héten javított csomagokat adott ki.

A The Hacker News szerint a hibát Ozgun Kultekin, a sebezhetőségek felderítésével és javításával foglalkozó Wakefield munkatársa találta. Ez a legsúlyosabb abban a négy glibc-hibában, amelyet ugyanabban a tanácsadó-sorozatban tettek közzé.

## Hogyan működik a hiba

Amikor egy program úgynevezett biztonságos végrehajtási módban (AT_SECURE) fut, a glibc-nek el kellene távolítania azokat a környezeti változókat, amelyekkel egy jogosultság nélküli felhasználó befolyásolhatná a kiemelt jogú folyamatot. A legfontosabb példa a setuid bináris, amely nem az indító felhasználó, hanem a tulajdonosa, gyakran a root jogaival fut.

Az érintett verziókban a glibc nem törli ebből a környezetből az `OUTPUT_CHARSET` változót. Ez határozza meg, milyen karakterkódolással jelennek meg a programok lefordított üzenetei. Egy egyszerű felhasználó által beállított érték így eljut a kiemelt jogú programig.

A Corgea biztonsági cég kipróbálta, mire ad ez lehetőséget. Két katakana karakter ISO-2022-JP kódolásra alakítva olyan bájtokat adott, amelyek `%s%s` formában értelmeződnek. Amikor egy tesztkód ezt a kimenetet a `printf` függvénynek adta át, a függvény két becsempészett argumentumot dolgozott fel. Ez a formázási karakterlánc típusú támadás alapja, amely régóta ismert hibaosztály, és memóriaolvasáshoz vagy -íráshoz vezethet.

## A kihasználás korlátai

A támadásnak több feltétele van. A támadónak már hozzáféréssel kell rendelkeznie a géphez, irányítania kell egy program környezetét, és futtatnia kell tudnia szabványos setuid programokat. Ezen felül egy lefordított üzenetnek formázási karakterláncként kell a `printf`-hez jutnia, a választott `OUTPUT_CHARSET` pedig nem lehet ASCII-kompatibilis.

A Corgea tesztjei nem jutottak el egy működő támadásig. "Nem találtunk nyilvános exploitot" (We found no public exploit), közölte a cég. A cikk megjelenésekor nem volt nyilvános jelentés valós kihasználásról, és a hiba nem szerepelt a CISA aktívan kihasznált sebezhetőségeket tartalmazó katalógusában. A glibc helyett musl könyvtárra épülő disztribúciók, például az Alpine Linux, nem érintettek, hacsak nem telepítik a sérülékeny glibc-t.

Az eset a 2023 októberében nyilvánosságra hozott Looney Tunables (CVE-2023-4911) hibára emlékeztet, amely szintén egy környezeti változón, a `GLIBC_TUNABLES`-en keresztül tett lehetővé helyi jogosultságszerzést.

## Hol van már javítás

Az Ubuntu a nyilvánosságra hozatal napján kiadta a USN-9730-1 közleményt. A javított libc6 verziók: 2.44-1ubuntu2.2 az Ubuntu 26.10-en, 2.43-2ubuntu2.8 a 26.04 LTS-en, 2.39-0ubuntu8.13 a 24.04 LTS-en és 2.35-0ubuntu3.19 a 22.04 LTS-en. Az Ubuntu 20.04 és 18.04 LTS státusza még vizsgálat alatt állt.

A Debian a DSA-6693-1 és a DLA-4975-1 közleménnyel javított. A Debian 13 (trixie) a glibc 2.41-12+deb13u6, a Debian 12 (bookworm) a 2.36-9+deb12u15 csomagot kapja. A Debian testing (forky) a cikk idején még sérülékenyként szerepelt, bár a javított forráscsomagot már elfogadták az unstable ágba.

Az upstream javítás a glibc 2.45-be került be. A disztribúciók visszaportolva szállítják, így a 2.45 alatti verziószám önmagában nem jelenti azt, hogy egy rendszer sérülékeny.

Ugyanebben a sorozatban három további glibc-hiba is szerepel, ezeket az e heti Ubuntu- és Debian-frissítések nem javítják. A CVE-2026-146837 (CVSS 7,0) a `LANG` változón és a `catopen()` függvényen keresztül tetszőleges útvonalról tölthet be üzenetkatalógust, de setuid és setgid programok ellen nem működik. A CVE-2026-146838 (CVSS 7,4) puffertúlcsordulás a széles karakteres átalakításban, és csak a CP1255 kódolást érinti. A CVE-2026-145112 (CVSS 3,7) kettős felszabadítás a reguláris kifejezéseket kezelő kódban, amely csak sikertelen memóriafoglaláskor jelentkezik.

## Mit jelent ez a vállalkozásodnak

A kockázat ott a legnagyobb, ahol sok ember vagy nem megbízható kód kaphat parancssort: megosztott szervereken, build gépeken és CI futtatókon. A Corgea azt javasolja, hogy a frissítés után indítsd újra a rendszert, mert a futó folyamatok az újraindulásig a régi könyvtárat használják. Ha a frissítés még nem lehetséges, a cég szerint a nem megbízható CI feladatokat érdemes setuid binárisok nélküli konténerekben vagy virtuális gépeken futtatni.

A legtöbb csapat számára a teendő egyszerű: telepítsd a disztribúció frissítését, ellenőrizd, hogy a javított libc6 vagy glibc csomag van fent, és ütemezd az újraindításokat. Az Ubuntu 20.04-et, 18.04-et vagy Debian testinget futtató gépeket addig figyelni kell, amíg az állapotuk nem tisztázódik.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/26-year-old-glibc-flaw-could-let-local.html)
