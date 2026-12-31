---
title: "Kritikus Livewire-hiba: bejelentkezés nélkül futtatható kód Laravel-oldalakon"
description: "A 4.3.2 és a 4.4.13 közötti verziók érintettek, ha egy oldal a Livewire lapozóját használja. A javítás a 4.4.14, más megoldás nincs."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Programozáshoz használt osztott, ergonomikus billentyűzet"
coverCredit: "Fotó: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-hírek, programming, php]
date: 2026-12-31 07:33
image: /articles/livewire-critical-php-flaw/share-hu.jpg
---

Kritikus hibát javítottak a Livewire-ben, a Laravel PHP-keretrendszer interaktív oldalakhoz használt népszerű eszköztárában. A hibával egy támadó fiók nélkül is saját kódot futtathat a szerveren. A projekt 2026. december 29-én tette közzé a biztonsági figyelmeztetést, a javítás a 4.4.14-es verzióban érkezett. A 4.3.2 és a 4.4.13 közötti összes kiadás érintett.

„A frissítésen kívül nincs más megoldás” - áll a figyelmeztetésben.

## Kit érint

Egy alkalmazás akkor van veszélyben, ha két feltétel teljesül. Az egyik, hogy valamelyik érintett verziót futtatja. A másik, hogy a támadó elér legalább egy olyan Livewire-komponenst, amely a `WithPagination` elemet használja. Ez bontja oldalakra a hosszú listákat, ezért gyakori a terméklistákban, a keresési találatoknál, a blogokban és az adminisztrációs táblázatokban.

Különleges beállítás nem kell hozzá, és az éles módban futó oldalak is sebezhetők. A bejelentkezés sem véd, ha bárki regisztrálhat, mert a nyílt regisztráció mögötti komponensek is elérhetőnek számítanak.

A Livewire 3.x, valamint a 4.0.0 és a 4.3.1 közötti verziók nem érintettek.

## Mire képes a támadó

A Livewire aláírja a böngészőnek küldött adatokat, hogy később felismerje őket. A figyelmeztetés szerint a támadó rá tudta venni a szervert, hogy preparált adatokat írjon alá, a Livewire pedig egy komponens frissítésekor megbízott ezekben. Így a támadó az általa választott osztályokból hozhatott létre objektumokat.

Ezután pusztán a Laravellel érkező osztályok segítségével:

- kiolvashatta a konfigurációt, benne az `APP_KEY` értékét
- hozzáférhetett az adatbázis rekordjaihoz
- tetszőleges PHP-kódot futtathatott a szerveren

Az `APP_KEY` az a titkos kulcs, amellyel a Laravel-alkalmazás adatokat titkosít és ír alá. Akinek megvan, az eredeti rés bezárása után is visszaélhet vele.

A projekt kritikusnak minősítette a hibát. A közzétételkor még nem volt CVE-száma, ezért a csak CVE-számokat figyelő ellenőrző eszközök nem feltétlenül jelzik. A keresendő azonosító: GHSA-cj62-77f8-5j8p. A hibát két kutató, kryzi és vicevirus jelentette. A The Hacker News megjegyzi, hogy a projekt nem említ valós támadásokat.

## Mit jelent ez a vállalkozásodnak

Sok céges weboldal, webshop és belső rendszer épül Laravelre, és a tulajdonosuk nem feltétlenül tudja, hogy Livewire is van benne. Ha nem te készítetted az oldalt, küldd el ezt a cikket a fejlesztődnek, és kérdezd meg, melyik verzió fut.

Fejlesztőként ezek a lépések:

- **Nézd meg a verziót.** Futtasd a `composer show livewire/livewire` parancsot minden projektben, a tesztoldalakon és a régi ügyfélprojekteken is.
- **Frissíts a 4.4.14-es vagy újabb verzióra,** és telepítsd az éles szerverre is. Ha csak a saját gépeden frissítesz, az oldal még nem védett.
- **Keress nyomokat.** Nézd át a szervernaplókat és a nemrég módosult fájlokat.
- **Támadás gyanúja esetén cseréld le a titkokat.** A projekt az `APP_KEY` és a konfigurációban tárolt többi belépési adat cseréjét javasolja. Ilyenek az adatbázis, a levelezés és a fizetés kulcsai.

Az `APP_KEY` cseréjét tervezd meg. A felhasználókat kijelentkezteti, és a régi kulccsal titkosított adatokról előbb gondoskodni kell.

Forrás: [Livewire biztonsági figyelmeztetés](https://github.com/livewire/livewire/security/advisories/GHSA-cj62-77f8-5j8p), [The Hacker News](https://thehackernews.com/2026/12/laravel-livewire-patches-critical-flaw.html)
