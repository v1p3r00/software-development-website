---
title: "Kritikus, hitelesítés nélkül kihasználható hibát javít a WordPress 7.1.2"
description: "A CVE-2026-87902 a 4.7.0 és a 7.1.1 közötti összes kiadást érinti."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Lakat és lánc egy régi ajtón"
coverCredit: "Fotó: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-hírek, biztonság, sérülékenységek, web]
date: 2026-09-23 12:15
---

A WordPress 7.1.2 egy kritikus sebezhetőséget javít, amellyel hitelesítés nélküli támadók az aktív témán kívülről tölthetnek be PHP fájlokat, és bizonyos szerver- és témabeállításoknál kódot futtathatnak. A CVE-2026-87902 jelű hiba a 4.7.0-tól a 7.1.1-ig minden kiadást érint. A Help Net Security 2026. szeptember 23-án számolt be a kiadásról.

## A sebezhetőség

A hiba útvonal-bejárási probléma a `get_page_template()` függvényben. A támadó elérheti, hogy a WordPress egy általa választott fájlt töltsön be a témamappákon kívülről, a PHP pedig ezt lefuttatja. Nem kell hozzá fiók, és felhasználói művelet sem. A hiba CVSS 4.0 pontszáma 9,2, hálózati hozzáférés, alacsony bonyolultság, jogosultság és felhasználói közreműködés nélkül.

Hogy kódfuttatás lehetséges-e, az attól függ, milyen PHP fájlok vannak a szerveren. A támadók a hibát a már meglévő fájlokkal kombinálhatják, így a fájlbeillesztésből parancsfuttatás lesz.

## Elkezdődött a kihasználás

Szeptember 24-i frissítésében a Patchstack WordPress biztonsági cég arról számolt be, hogy kutatók és támadók már pásztázzák az oldalakat. A Patchstack szerint a támadók már a pearcmd.php fájlt is betöltik, és nyilvános szkennelőeszközök keringenek a hibához. A pearcmd.php a PHP PEAR csomagkezelőjének része, és sok szerveren megtalálható, ezért gyakori segédeszköz ahhoz, hogy a fájlbeillesztésből kódfuttatás legyen. A Patchstack szerint a hibát célzó forgalom már több mint tízszerese az első estén mértnek.

## Javítás régi verziókhoz is

A javítás a WordPress 7.1.2-ben és 24 régebbi ágban érhető el, a 7.0.6-tól a 4.7.37-ig. A WordPress szerint gesztusként minden olyan ágba visszavezették a biztonsági javítást, amely biztonsági frissítést kaphat, jelenleg a 4.7-ig. Az automatikus háttérfrissítést használó oldalak maguktól frissülnek. A többieknek azonnal frissíteniük kell a vezérlőpult Frissítések oldalán.

## Mit tegyenek az oldaltulajdonosok

Az oldaltulajdonosok ellenőrizzék, hogy a frissítés települt-e, főleg ott, ahol az automatikus frissítés ki van kapcsolva, vagy a tárhelyszolgáltató kezeli. A tárhelyszolgáltatók blokkolhatják az útvonal-bejárást vagy a pearcmd.php elérését célzó kéréseket is. Mivel a WordPress a weboldalak jelentős részét futtatja, a javítatlan oldalak várhatóan még sokáig automatizált támadások célpontjai lesznek.

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/09/23/cve-2026-87902-wordpress-7-1-2-security-release/), 2026. szeptember 23.
